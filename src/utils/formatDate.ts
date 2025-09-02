export const convertDateTime = (timeString: string) => {
  const now = new Date();
  const time = new Date(timeString);

  // Adjust for IST (Indian Standard Time)
  time.setHours(time.getHours() - 5);
  time.setMinutes(time.getMinutes() - 30);

  const diffInDays = Math.floor((+now - +time) / (1000 * 60 * 60 * 24));

  const formatTime = (date: Date) => {
    const hours = date.getHours();
    const minutes = date.getMinutes();
    const period = hours >= 12 ? 'PM' : 'AM';
    const formattedHours = hours % 12 === 0 ? 12 : hours % 12;
    const formattedMinutes = minutes < 10 ? '0' + minutes : minutes;
    return `${formattedHours}:${formattedMinutes} ${period}`;
  };

  if (diffInDays === 0) {
    return `Today - ${formatTime(time)}`;
  } else if (diffInDays === 1) {
    return `Yesterday - ${formatTime(time)}`;
  } else {
    const monthNames = [
      'January', 'February', 'March', 'April', 'May', 'June',
      'July', 'August', 'September', 'October', 'November', 'December',
    ];
    const month = monthNames[time.getMonth()];
    const day = time.getDate();
      const year = time.getFullYear();
    return ` ${month} ${day}, ${year} - ${formatTime(time)}`;
  }
};