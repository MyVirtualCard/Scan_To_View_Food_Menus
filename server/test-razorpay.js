import Razorpay from "razorpay";

const razorpay = new Razorpay({
  key_id: "rzp_test_oa7pbewGtzgXSQ",
  key_secret: "z1Cm8ZI1xQnWrxBpW1PfLpRD",
});

try {
  const order = await razorpay.orders.create({
    amount: 100,
    currency: "INR",
    receipt: "test_receipt",
  });

  console.log("SUCCESS:", order);
} catch (err) {
  console.log("ERROR:", err);
}