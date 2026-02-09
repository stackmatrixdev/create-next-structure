/**
 * Example API Service Template
 * Responsibility: Template for creating new API services
 *
 * USAGE GUIDE:
 * Copy this file and rename it to match your resource (e.g., postsApi.js, productsApi.js)
 * Replace 'Example' with your resource name
 *
 * STEPS TO CREATE NEW API SERVICE:
 * 1. Copy this file
 * 2. Rename file and variables
 * 3. Define your tag types in store/api/apiSlice.js
 * 4. Update endpoints with your API routes
 * 5. Import and use hooks in your components
 *
 * EXAMPLE FOR POSTS API:
 * ```jsx
 * // store/api/postsApi.js
 * import { apiSlice } from './apiSlice';
 *
 * export const postsApi = apiSlice.injectEndpoints({
 *   endpoints: (builder) => ({
 *     getPosts: builder.query({
 *       query: () => '/posts',
 *       providesTags: ['Posts'],
 *     }),
 *     createPost: builder.mutation({
 *       query: (postData) => ({
 *         url: '/posts',
 *         method: 'POST',
 *         body: postData,
 *       }),
 *       invalidatesTags: ['Posts'],
 *     }),
 *   }),
 * });
 *
 * export const { useGetPostsQuery, useCreatePostMutation } = postsApi;
 * ```
 */

import { apiSlice } from "./apiSlice";

export const exampleApi = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    // GET - Fetch list of items
    getExamples: builder.query({
      query: (params = {}) => {
        const queryString = new URLSearchParams(params).toString();
        return `/examples${queryString ? `?${queryString}` : ""}`;
      },
      providesTags: (result) =>
        result
          ? [
              ...result.data.map(({ id }) => ({ type: "Example", id })),
              { type: "Example", id: "LIST" },
            ]
          : [{ type: "Example", id: "LIST" }],
    }),

    // GET - Fetch single item by ID
    getExampleById: builder.query({
      query: (id) => `/examples/${id}`,
      providesTags: (result, error, id) => [{ type: "Example", id }],
    }),

    // POST - Create new item
    createExample: builder.mutation({
      query: (data) => ({
        url: "/examples",
        method: "POST",
        body: data,
      }),
      invalidatesTags: [{ type: "Example", id: "LIST" }],
    }),

    // PUT - Update item
    updateExample: builder.mutation({
      query: ({ id, ...data }) => ({
        url: `/examples/${id}`,
        method: "PUT",
        body: data,
      }),
      invalidatesTags: (result, error, { id }) => [
        { type: "Example", id },
        { type: "Example", id: "LIST" },
      ],
    }),

    // DELETE - Delete item
    deleteExample: builder.mutation({
      query: (id) => ({
        url: `/examples/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: [{ type: "Example", id: "LIST" }],
    }),
  }),
});

// Export hooks for usage in components
export const {
  useGetExamplesQuery,
  useGetExampleByIdQuery,
  useCreateExampleMutation,
  useUpdateExampleMutation,
  useDeleteExampleMutation,
} = exampleApi;
