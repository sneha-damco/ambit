export const formatIsoDate = (timestamp: string) => {
    const dateInUTC = new Date(timestamp);
    const options = { timeZone: "Asia/Kolkata", hour12: true };
    
    return dateInUTC.toLocaleString("en-CL", options);
};
