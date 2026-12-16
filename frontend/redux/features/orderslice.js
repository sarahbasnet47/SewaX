import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

export const orderSlice = createApi({
  reducerPath: "orderApi",

  baseQuery: fetchBaseQuery({
    baseUrl: import.meta.env.VITE_API_URL,
    credentials: "include",
  }),

  tagTypes: ["Orders"],

  endpoints: (builder) => ({
    // GET ALL ORDERS - ADMIN
    getOrders: builder.query({
      query: () => ({
        url: "/order/get",
        method: "GET",
      }),
      providesTags: ["Orders"],
    }),

    // GET ORDER BY ID
    getOrderById: builder.query({
      query: (id) => ({
        url: `/order/getbyid/${id}`,
        method: "GET",
      }),
    }),

    // CREATE ORDER - CUSTOMER
    createOrder: builder.mutation({
      query: (data) => ({
        url: "/order",
        method: "POST",
        body: data,
      }),
      invalidatesTags: ["Orders"],
    }),

    // UPDATE ORDER - ADMIN
    updateOrder: builder.mutation({
      query: ({ id, data }) => ({
        url: `/order/update/${id}`,
        method: "PUT",
        body: data,
      }),
      invalidatesTags: ["Orders"],
    }),

    // DELETE ORDER - ADMIN
    deleteOrder: builder.mutation({
      query: (id) => ({
        url: `/order/delete/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: ["Orders"],
    }),

    // GET VENDOR ORDERS
    getMyVendorOrders: builder.query({
      query: () => ({
        url: "/order/my-orders",
        method: "GET",
      }),
      providesTags: ["Orders"],
    }),

    // GET CUSTOMER ORDERS
    getMyCustomerOrders: builder.query({
      query: () => ({
        url: "/order/customer/my-orders",
        method: "GET",
      }),
      providesTags: ["Orders"],
    }),

    // UPDATE VENDOR ORDER STATUS
    updateVendorOrderStatus: builder.mutation({
      query: ({ id, status }) => ({
        url: `/order/vendor/status/${id}`,
        method: "PATCH",
        body: { status },
      }),
      invalidatesTags: ["Orders"],
    }),
  }),
});

export const {
  useGetOrdersQuery,
  useGetOrderByIdQuery,
  useCreateOrderMutation,
  useUpdateOrderMutation,
  useDeleteOrderMutation,
  useGetMyVendorOrdersQuery,
  useGetMyCustomerOrdersQuery,
  useUpdateVendorOrderStatusMutation,
} = orderSlice;
