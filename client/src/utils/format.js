export const hourFormatString = (mins) => {
  let returnString = '';

  if (mins < 60) {
    returnString = `${mins}min`;
    return returnString;
  }

  returnString = `${Math.floor(mins / 60)}h`;

  if (mins % 60 != 0) {
    returnString += ` ${mins % 60}min`;
  }

  return returnString;
};

export const initCap = (string) => {
  const split = [...string];
  split[0] = split[0].toUpperCase();

  return split.join('');
};
