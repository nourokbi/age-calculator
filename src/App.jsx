/* eslint-disable no-unused-vars */
import { useState } from "react";
import "./App.css";

function App() {
  const [date, setDate] = useState({
    day: "",
    month: "",
    year: "",
  });
  const [userDate, setUserDate] = useState({});

  function validateDate() {
    const { day, month, year } = date;

    if (year > new Date().getFullYear()) {
      return false;
    }
    if (day === "" || month === "" || year === "") {
      return false;
    }
    if (day < 1 || day > 31) {
      return false;
    }
    if (month < 1 || month > 12) {
      return false;
    }
    return true;
  }

  function handleSubmit(e) {
    e.preventDefault();
    const currentDate = new Date();
    const currentYear = currentDate.getFullYear();
    const currentMonth = currentDate.getMonth();

    if (validateDate()) {
      let years = currentYear - date.year;
      let months = currentMonth - date.month;

      if (months < 0) {
        years--;
        months += 12;
      }

      let days = date.day - currentDate.getDate();
      if (days < 0) {
        months--;
        days += 30;
      }
      setUserDate({ years, months, days });
    } else {
      console.log("Invalid date");
    }
  }

  return (
    <>
      <div className="container">
        <form autoComplete="off" onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="day">DAY</label>
            <input
              type="number"
              id="day"
              value={date["day"]}
              onChange={(e) => {
                setDate({ ...date, day: e.target.value });
              }}
              placeholder="DD"
            />
          </div>
          <div className="form-group">
            <label htmlFor="month">MONTH</label>
            <input
              type="number"
              id="month"
              name="month"
              value={date["month"]}
              onChange={(e) => {
                setDate({ ...date, month: e.target.value });
              }}
              placeholder="MM"
            />
          </div>
          <div className="form-group">
            <label htmlFor="year">YEAR</label>
            <input
              type="number"
              id="year"
              name="year"
              value={date["year"]}
              onChange={(e) => {
                setDate({ ...date, year: e.target.value });
              }}
              placeholder="YYYY"
            />
          </div>
          <button type="submit">
            <img src="/src/assets/images/icon-arrow.svg" alt="Arrow" />
          </button>
        </form>
        <div className="output">
          <div id="years">
            <span>{userDate ? userDate.years : "--"}</span>years
          </div>
          <div id="months">
            <span>{userDate ? userDate.months : "--"}</span>months
          </div>
          <div id="days">
            <span>{userDate ? userDate.days : "--"}</span>days
          </div>
        </div>
      </div>
    </>
  );
}

export default App;
