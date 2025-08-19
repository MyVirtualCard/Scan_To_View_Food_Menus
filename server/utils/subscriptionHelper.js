import dayjs from "dayjs";

export const calculateExpiry = (duration) => {
  const start = dayjs();
  let end = start;
  switch (duration) {
    case "1M": end = start.add(1, "month"); break;
    case "3M": end = start.add(3, "month"); break;
    case "6M": end = start.add(6, "month"); break;
    case "1Y": end = start.add(1, "year"); break;
    default: throw new Error("Invalid duration");
  }
  return { start: start.toDate(), end: end.toDate() };
};
