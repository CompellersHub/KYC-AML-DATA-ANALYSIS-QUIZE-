import { createSlice,createAsyncThunk } from "@reduxjs/toolkit";

interface Category{
  key:string,
  id: number // this the current id for the particular category in the indexdb store
}

interface state{
  version: number,
  category: Category[]
}

const initialState:state = {
    version: 1,
    category: []
}

const versionReducer = createSlice({
    name: 'indexdb',
    initialState,
    reducers: {
        changeVersion: (state, action) => {
            state.version = action.payload
            return state
        },
        updateStoreKey: (state,action) => {
          const index = state.category.findIndex(x => x.key == action.payload.key)
          if(index < 0){
            if(Object.values(action.payload).length > 1){
              state.category = [...state.category, action.payload]
              return state
            }
          }else state.category[index] = action.payload

          return state
        },
        deleteStoreKey: (state,action) => {
          // console.log('payload --->', action.payload)
          state.category = state.category.filter((x:Category) => x.key !== action.payload)
          // console.log('catergory -->', state.category)
          return state
        }
    },
    extraReducers:(builder) => {
        builder
          .addCase(changeVersionAsync.pending, (state, action) => {
            // alert(action.meta.arg)
            console.log(action.meta.requestStatus)
          })
          .addCase(changeVersionAsync.fulfilled, (state, action) => {
            console.log(action.payload)
          })
          .addCase(changeVersionAsync.rejected, (state, action) => {
            console.log(action.error);
            alert(action.error.message)
          })
          // .addCase(updateKeyAsync.pending, (state, action) => {
          //   // alert(action.meta.arg)
          //   console.log(action.meta.requestStatus)
          // })
          // .addCase(updateKeyAsync.fulfilled, (state, action) => {
          //   console.log(action.payload)
          // })
          // .addCase(updateKeyAsync.rejected, (state, action) => {
          //   console.log(JSON.stringify(action.error,null,2));
          //   // alert(action.error.message)
          // })
          .addCase(removeKeyAsync.pending, (state, action) => {
            // alert(action.meta.arg)
            console.log(action.meta.requestStatus)
          })
          .addCase(removeKeyAsync.fulfilled, (state, action) => {
            console.log(action.payload)
          })
          .addCase(removeKeyAsync.rejected, (state, action) => {
            console.log(action.error);
            alert(action.error.message)
          })
        }
})

export const { changeVersion, updateStoreKey, deleteStoreKey } = versionReducer.actions;

// middlewares
export const changeVersionAsync = createAsyncThunk('indexdb/changeVersionAsync', async (data:any,{dispatch}) => {
    dispatch(changeVersion(data))
    return data
})

// export const updateKeyAsync = createAsyncThunk('indexdb/updateKeyAsync', async (data:Category,{dispatch}) => {
//   console.log('called during delete')
//     // dispatch(updateStoreKey(data))
//     return data
// })

export const removeKeyAsync = createAsyncThunk('indexdb/removeKeyAsync', async (data:string,{dispatch}) => {
  console.log('delete method called')
    
  dispatch(deleteStoreKey(data))
  return data
})


export default versionReducer.reducer;
