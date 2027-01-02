// Propleme Title = Flash Sale Countdown
// Proplem Description = Create a reusable React component that displays a countdown timer for a flash sale. The component should accept a prop for the number of seconds to count down from and display the remaining time in seconds. When the countdown reaches zero, it should display a message indicating that the sale has ended.

import CountDown from "./CountDown";

function Page() {
  return (
    <div>
      <h1>Flash Sale Countdown</h1>
      <p>This component displays a countdown timer for a flash sale.</p>

      <CountDown seconds={10} />
    </div>
  );
}

export default Page;
