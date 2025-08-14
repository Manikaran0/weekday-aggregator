// solution.js
// Converts a set of dated values into a full week map,
// filling any missing days with interpolated values.

function solution(D) {
    const days = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

    // Start with all days set to null
    const weekData = {
        Mon: null, Tue: null, Wed: null,
        Thu: null, Fri: null, Sat: null, Sun: null
    };

    // Step 1: Sum values for each weekday
    for (let dateStr in D) {
        const dayName = days[new Date(dateStr).getDay()];
        weekData[dayName] = (weekData[dayName] ?? 0) + D[dateStr];
    }

    // Step 2: Fill missing days by linear interpolation
    const keys = Object.keys(weekData);

    for (let i = 0; i < keys.length; i++) {
        if (weekData[keys[i]] === null) {
            // Look backwards to find the last known day
            let prevIndex = (i - 1 + 7) % 7;
            while (weekData[keys[prevIndex]] === null) {
                prevIndex = (prevIndex - 1 + 7) % 7;
            }

            // Look forwards to find the next known day
            let nextIndex = (i + 1) % 7;
            while (weekData[keys[nextIndex]] === null) {
                nextIndex = (nextIndex + 1) % 7;
            }

            const prevValue = weekData[keys[prevIndex]];
            const nextValue = weekData[keys[nextIndex]];

            // Gap between known days
            let gap = (nextIndex - prevIndex + 7) % 7;
            if (gap === 0) gap = 7;

            // How much to increase per missing day
            const step = (nextValue - prevValue) / gap;

            // Fill missing values
            for (let g = 1; g < gap; g++) {
                const fillIndex = (prevIndex + g) % 7;
                if (weekData[keys[fillIndex]] === null) {
                    weekData[keys[fillIndex]] = Math.round(prevValue + step * g);
                }
            }
        }
    }

    return weekData;
}

module.exports = { solution };
