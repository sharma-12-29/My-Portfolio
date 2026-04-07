import { createSlice } from '@reduxjs/toolkit'


const initialState = {
pastes:localStorage.getItem('pastes') ? JSON.parse(localStorage.getItem('pastes')) : []
}

export const pasteSlice = createSlice({
  name: 'paste',
  initialState,
  reducers: {
    addtopaste: (state, action) => {

    },
      updatetopaste: (state,action) => {
    
    },
    resetallpaste: (state, action) => {
   
    },
    removefrompaste: (state, action) => {
   
    },
  },
})

// Action creators are generated for each case reducer function
export const { addtopaste, updatetopaste, resetallpaste, removefrompaste } = pasteSlice.actions

export default pasteSlice.reducer