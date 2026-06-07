export const placeOrder = async (
  orderData
) => {
  try {
    // Simulate API delay
    await new Promise((resolve) =>
      setTimeout(resolve, 1500)
    );

    return {
      success: true,
      orderId:
        'MS' + Date.now(),
      data: orderData,
    };
  } catch (error) {
    return {
      success: false,
      error:
        'Failed to place order',
    };
  }
};
