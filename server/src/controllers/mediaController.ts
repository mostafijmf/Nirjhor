import { UploadApiResponse } from "cloudinary";
import { ExpressProps } from "../types";
import { errorResponse, successResponse } from "./responseController";
import cloudinary from "../config/cloudinary.config";
import Media from "../models/mediaModel";
import createPagination from "../libs/pagination";

const FOLDER = "Nirjhor/Media";

// POST: "/api/media/upload" | Upload media by admin
export const uploadMedia: ExpressProps = async (req, res, next) => {
  try {
    const files = req.files as Express.Multer.File[];

    // <!-- Upload images to cloudinary -->
    const uploadResults = await Promise.all<UploadApiResponse>(
      files.map(async (file) => {
        const bytes = Buffer.from(file.buffer);

        return new Promise((resolve, reject) => {
          cloudinary.uploader
            .upload_stream(
              { folder: FOLDER, resource_type: "auto" },
              (error, result) => {
                if (error) {
                  reject(error);
                  return;
                }
                resolve(result as UploadApiResponse);
              }
            ).end(bytes);
        });
      })
    );

    const mediaUrls = uploadResults.map((result) => ({
      url: result.secure_url,
      format: result.format,
      size: result.bytes
    }));

    const result = await Media.create(mediaUrls)

    return successResponse(res, {
      statusCode: 201,
      message: `Media has been uploaded successfully`,
      payload: result,
    });
  } catch (error) {
    next(error)
  }
};

// GET: "/api/media" | Get media by admin
export const getAllMedia: ExpressProps = async (req, res, next) => {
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

    const media = await Media.find(filter)
      .skip((page - 1) * limit)
      .limit(limit)
      .sort({ createdAt: -1 });

    const count = await Media.find(filter).countDocuments();

    const result = {
      media,
      pagination: createPagination({ count, limit, page }),
    };

    return successResponse(res, {
      statusCode: 200,
      message: `Media were returned successfully`,
      payload: result,
    });
  } catch (error) {
    next(error)
  }
};

// DELETE: "/api/media" | Admin delete media by id
export const deleteMediaById: ExpressProps = async (req, res, next) => {
  try {
    const { id } = req.params;

    const media = await Media.findById(id);
    if (!media)
      return errorResponse(res, { statusCode: 404, message: 'The media does not exist' });

    await removeMediaFromCloudinary(media?.url, FOLDER);

    await Media.findByIdAndDelete(id);

    return successResponse(res, {
      statusCode: 200,
      message: `Media has been deleted successfully`,
      payload: {},
    });
  } catch (error) {
    next(error)
  }
};

// DELETE: "/api/media/multiple" | Admin delete multiple media by ids
export const deleteMultipleMediaByIds: ExpressProps = async (req, res, next) => {
  try {
    const ids: string[] = req.body;
    const mediaList = await Media.find({ _id: { $in: ids } });

    await Promise.all(
      mediaList.map(async (file) => {
        try {
          await removeMediaFromCloudinary(file.url, FOLDER);
        } catch (err) {
          console.error(`Failed to delete from Cloudinary: ${file.url}`, err);
        }
      })
    );

    await Media.deleteMany({ _id: { $in: ids } });

    return successResponse(res, {
      statusCode: 200,
      message: `Media has been deleted successfully`,
      payload: {},
    });
  } catch (error) {
    next(error)
  }
};

const removeMediaFromCloudinary = async (url: string, folder: string) => {
  const pathSegments = url.split("/");
  const lastSegment = pathSegments[pathSegments.length - 1];
  const publicId = lastSegment.split(".")[0];

  // Guess type by extension
  const ext = lastSegment.split(".").pop()?.toLowerCase();
  let resourceType: "image" | "video" = "image";
  if (["mp4", "mov", "avi", "wmv", "mkv", "webm", "flv", "ogg"].includes(ext || "")) {
    resourceType = "video";
  };

  const result = await cloudinary.uploader.destroy(`${folder}/${publicId}`, {
    resource_type: resourceType
  });

  return result;
};