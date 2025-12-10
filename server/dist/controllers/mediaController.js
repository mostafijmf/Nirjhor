"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.deleteMultipleMediaByIds = exports.deleteMediaById = exports.getAllMedia = exports.uploadMedia = void 0;
const responseController_1 = require("./responseController");
const cloudinary_config_1 = __importDefault(require("../config/cloudinary.config"));
const mediaModel_1 = __importDefault(require("../models/mediaModel"));
const pagination_1 = __importDefault(require("../libs/pagination"));
const FOLDER = "Nirjhor/Media";
// POST: "/api/media/upload" | Upload media by admin
const uploadMedia = (req, res, next) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const files = req.files;
        // <!-- Upload images to cloudinary -->
        const uploadResults = yield Promise.all(files.map((file) => __awaiter(void 0, void 0, void 0, function* () {
            const bytes = Buffer.from(file.buffer);
            return new Promise((resolve, reject) => {
                cloudinary_config_1.default.uploader
                    .upload_stream({ folder: FOLDER, resource_type: "auto" }, (error, result) => {
                    if (error) {
                        reject(error);
                        return;
                    }
                    resolve(result);
                }).end(bytes);
            });
        })));
        const mediaUrls = uploadResults.map((result) => ({
            url: result.secure_url,
            format: result.format,
            size: result.bytes
        }));
        const result = yield mediaModel_1.default.create(mediaUrls);
        return (0, responseController_1.successResponse)(res, {
            statusCode: 201,
            message: `Media has been uploaded successfully`,
            payload: result,
        });
    }
    catch (error) {
        next(error);
    }
});
exports.uploadMedia = uploadMedia;
// GET: "/api/media" | Get media by admin
const getAllMedia = (req, res, next) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const search = req.query.search || '';
        const page = Number(req.query.page) || 1;
        const limit = Number(req.query.limit) || 20;
        const searchRegExp = new RegExp('.*' + search + '.*', 'i');
        const filter = {
            $or: [
                { filename: { $regex: searchRegExp } },
                { filepath: { $regex: searchRegExp } },
                { format: { $regex: searchRegExp } },
                { url: { $regex: searchRegExp } },
            ]
        };
        const media = yield mediaModel_1.default.find(filter)
            .skip((page - 1) * limit)
            .limit(limit)
            .sort({ createdAt: -1 });
        const count = yield mediaModel_1.default.find(filter).countDocuments();
        const result = {
            media,
            pagination: (0, pagination_1.default)({ count, limit, page }),
        };
        return (0, responseController_1.successResponse)(res, {
            statusCode: 200,
            message: `Media were returned successfully`,
            payload: result,
        });
    }
    catch (error) {
        next(error);
    }
});
exports.getAllMedia = getAllMedia;
// DELETE: "/api/media" | Admin delete media by id
const deleteMediaById = (req, res, next) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const { id } = req.params;
        const media = yield mediaModel_1.default.findById(id);
        if (!media)
            return (0, responseController_1.errorResponse)(res, { statusCode: 404, message: 'The media does not exist' });
        yield removeMediaFromCloudinary(media === null || media === void 0 ? void 0 : media.url, FOLDER);
        yield mediaModel_1.default.findByIdAndDelete(id);
        return (0, responseController_1.successResponse)(res, {
            statusCode: 200,
            message: `Media has been deleted successfully`,
            payload: {},
        });
    }
    catch (error) {
        next(error);
    }
});
exports.deleteMediaById = deleteMediaById;
// DELETE: "/api/media/multiple" | Admin delete multiple media by ids
const deleteMultipleMediaByIds = (req, res, next) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const ids = req.body;
        const mediaList = yield mediaModel_1.default.find({ _id: { $in: ids } });
        yield Promise.all(mediaList.map((file) => __awaiter(void 0, void 0, void 0, function* () {
            try {
                yield removeMediaFromCloudinary(file.url, FOLDER);
            }
            catch (err) {
                console.error(`Failed to delete from Cloudinary: ${file.url}`, err);
            }
        })));
        yield mediaModel_1.default.deleteMany({ _id: { $in: ids } });
        return (0, responseController_1.successResponse)(res, {
            statusCode: 200,
            message: `Media has been deleted successfully`,
            payload: {},
        });
    }
    catch (error) {
        next(error);
    }
});
exports.deleteMultipleMediaByIds = deleteMultipleMediaByIds;
const removeMediaFromCloudinary = (url, folder) => __awaiter(void 0, void 0, void 0, function* () {
    var _a;
    const pathSegments = url.split("/");
    const lastSegment = pathSegments[pathSegments.length - 1];
    const publicId = lastSegment.split(".")[0];
    // Guess type by extension
    const ext = (_a = lastSegment.split(".").pop()) === null || _a === void 0 ? void 0 : _a.toLowerCase();
    let resourceType = "image";
    if (["mp4", "mov", "avi", "wmv", "mkv", "webm", "flv", "ogg"].includes(ext || "")) {
        resourceType = "video";
    }
    ;
    const result = yield cloudinary_config_1.default.uploader.destroy(`${folder}/${publicId}`, {
        resource_type: resourceType
    });
    return result;
});
