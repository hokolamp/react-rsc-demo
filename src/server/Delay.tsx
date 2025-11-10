export const Delay = async ({ seconds }: { seconds: number }) => {
  await new Promise((resolve) => setTimeout(resolve, seconds * 1000));
  return <p>Delayed for {seconds} seconds</p>;
};
