const axios = require("axios");

const callFulfillmentAPI = async (clientId, orderId) => {
  try {
    const response = await axios.post(
      "https://jsonplaceholder.typicode.com/posts",
      {
        userId: clientId,
        title: orderId.toString(),
      }
    );

    return response.data.id; // fulfillment ID
  } catch (error) {
    throw new Error("Fulfillment API failed");
  }
};

module.exports = { callFulfillmentAPI };