function getMonthName(number) {
    const MonthNames = [
        "January", "February", "March", "April", "May", "June",
        "July", "August", "September", "October", "November", "December"
    ];
    if (number >= 1 &&  number <=12) {
        return MonthNames[number - 1];
    } else {
        return "Invalid Month";
        
    }
    
}
 module.exports = getMonthName