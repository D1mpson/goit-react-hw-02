import { useState, useEffect } from "react";
import Description from "../Description/Description";
import Feedback from "../Feedback/Feedback"
import Options from "../Options/Options"
import Notification from "../Notification/Notification";

export default function App() {

  const [values, setValues] = useState(() => {
    const saved = window.localStorage.getItem("feedback");
    return saved !== null
        ? JSON.parse(saved)
        : { good: 0, neutral: 0, bad: 0 };
  });

  useEffect(() => {
      window.localStorage.setItem("feedback", JSON.stringify(values));
  }, [values]);

  const updateFeedback = feedbackType => {
    // Тут використовуй сеттер, щоб оновити стан
    setValues((value) => ({
      ...value,
      [feedbackType]: value[feedbackType] + 1
    }));
  };

  const resetFeedback = () => setValues({
    good: 0,
    neutral: 0,
    bad: 0
  });

  const totalFeedback = values.good + values.neutral + values.bad;
  const positiveFeedback = Math.round(((values.good + (values.neutral / 2)) / totalFeedback) * 100);


  return (
    <>
      <Description />
      <Options
        onFeedback={updateFeedback}
        onReset={resetFeedback}
        totalFeedback={totalFeedback}
      />

      {totalFeedback > 0 ? (
        <Feedback
          good={values.good}
          neutral={values.neutral}
          bad={values.bad}
          totalFeedback={totalFeedback}
          positiveFeedback={positiveFeedback}
        />
      ) : (
        <Notification />
      )}
    </>
  );
}