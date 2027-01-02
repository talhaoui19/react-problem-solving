import { useEffect, useState } from "react";

function CountDown({ seconds }: { seconds: number }) {
  const [timeLeft, setTimeLeft] = useState<number>(seconds);
  const [isRunning, setIsRunning] = useState<boolean>(false);

  const minutes = Math.floor(timeLeft / 60);
  const remainingSeconds = timeLeft % 60;

  useEffect(() => {
    if (!isRunning || timeLeft <= 0) return;

    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          return 0;
        }

        return prev - 1;
      });
    }, 1000);

    return () => {
      clearInterval(timer);
    };
  }, [isRunning, timeLeft]);
  return (
    <div>
      <div>
        {minutes.toString().padStart(2, "0")}:
        {remainingSeconds.toString().padStart(2, "0")}
        <br />
        <br />
        {timeLeft === 0 && <span style={{ color: "red" }}>Offer ended</span>}
        <div>
          <button
            type="button"
            disabled={timeLeft === 0 || isRunning}
            onClick={() => setIsRunning(true)}
          >
            Start
          </button>
          <button
            type="button"
            disabled={!isRunning}
            onClick={() => setIsRunning(false)}
          >
            Pause
          </button>
          <button
            type="button"
            onClick={() => {
              setTimeLeft(seconds);
              setIsRunning(false);
            }}
          >
            Reset
          </button>
        </div>
      </div>
    </div>
  );
}

export default CountDown;
