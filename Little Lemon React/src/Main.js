import React, { useReducer } from "react";
import BookingForm from "./BookingForm";

// ലഭ്യമായ സമയങ്ങൾ മാറ്റാനുള്ള ഫംഗ്‌ഷൻ
export const updateTimes = (state, action) => {
  return state; // തൽക്കാലം ഇത് പഴയ സമയങ്ങൾ തന്നെ തിരിച്ചു നൽകും
};

// പ്രാരംഭ സമയങ്ങൾ
export const initializeTimes = () => {
  return ["17:00", "18:00", "19:00", "20:00", "21:00", "22:00"];
};

const Main = () => {
  const [availableTimes, dispatch] = useReducer(updateTimes, [], initializeTimes);

  return (
    <main>
      <h1>Reserve a Table</h1>
      <BookingForm availableTimes={availableTimes} />
    </main>
  );
};

export default Main;