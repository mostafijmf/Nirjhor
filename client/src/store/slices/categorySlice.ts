import { ICategory } from "@/types";
import { createSlice } from "@reduxjs/toolkit";

const mobileMenuSlice = createSlice({
  name: "mobile_menu",
  initialState: {
    parentNames: [] as string[],
    categoryStack: [] as ICategory[][],
    direction: 0 as number, // Direction for slide animation
  },
  reducers: {
    expandCategory: (state, actions: {
      payload: {
        parentNames: string;
        categoryStack: ICategory[];
      };
      type: string;
    }) => {
      state.parentNames.unshift(actions.payload.parentNames);
      state.categoryStack.unshift(actions.payload.categoryStack);
      state.direction = 1;
    },
    backToPrevCategory: (state) => {
      state.categoryStack.shift();
      state.parentNames.shift();
      state.direction = -1;
    },
  },
});

export const { expandCategory, backToPrevCategory } = mobileMenuSlice.actions;
export default mobileMenuSlice.reducer;
