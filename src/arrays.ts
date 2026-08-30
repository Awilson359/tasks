/**
 * Consume an array of numbers, and return a new array containing
 * JUST the first and last number. If there are no elements, return
 * an empty array. If there is one element, the resulting list should
 * the number twice.
 */
export function bookEndList(numbers: number[]): number[] {
    if (numbers.length === 0) {
        return [];
    } else if (numbers.length === 1) {
        return [numbers[0], numbers[0]];
    }
    let firstLastNumbers: number[] = [numbers[0], numbers[numbers.length - 1]];
    return firstLastNumbers;
}

/**
 * Consume an array of numbers, and return a new array where each
 * number has been tripled (multiplied by 3).
 */
export function tripleNumbers(numbers: number[]): number[] {
    const tripled = numbers.map((num: number): number => num * 3);
    return tripled;
}

/**
 * Consume an array of strings and convert them to integers. If
 * the number cannot be parsed as an integer, convert it to 0 instead.
 */
export function stringsToIntegers(numbers: string[]): number[] {
    // let parsedNumbers: number[] = [];
    const parsed = numbers.map((num: string): number =>
        Number.isNaN(Number(num)) ? 0 : Number(num),
    );
    return parsed;
}

/**
 * Consume an array of strings and return them as numbers. Note that
 * the strings MAY have "$" symbols at the beginning, in which case
 * those should be removed. If the result cannot be parsed as an integer,
 * convert it to 0 instead.
 */
// Remember, you can write functions as lambdas too! They work exactly the same.
export const removeDollars = (amounts: string[]): number[] => {
    const noDollarSigns: number[] = amounts.map((value: string): number =>
        value[0] === "$" ?
            Number.isNaN(Number(value.slice(1))) ?
                0
            :   Number(value.slice(1))
        : Number.isNaN(Number(value)) ? 0
        : Number(value),
    );

    return noDollarSigns;
};

/**
 * Consume an array of messages and return a new list of the messages. However, any
 * string that ends in "!" should be made uppercase. Also, remove any strings that end
 * in question marks ("?").
 */
export const shoutIfExclaiming = (messages: string[]): string[] => {
    const shoutMessages: string[] = messages.map((message: string): string => {
        if (message[message.length - 1] === "!") {
            message = message.toUpperCase();
        }
        return message;
    });
    const noQuestionMarks: string[] = shoutMessages.filter(
        (message: string): boolean => message[message.length - 1] !== "?",
    );
    return noQuestionMarks;
};

/**
 * Consumes an array of words and returns the number of words that are LESS THAN
 * 4 letters long.
 */
export function countShortWords(words: string[]): number {
    const wordLengths: number[] = words.map((word: string): number => {
        return word.length;
    });

    const shortWordsOnly: number[] = wordLengths.filter(
        (length: number) => length < 4,
    );
    return shortWordsOnly.length;
}

/**
 * Consumes an array of colors (e.g., 'red', 'purple') and returns true if ALL
 * the colors are either 'red', 'blue', or 'green'. If an empty list is given,
 * then return true.
 */
export function allRGB(colors: string[]): boolean {
    const onlyRGB: boolean = colors.every(
        (color: string): boolean =>
            color === "red" || color === "blue" || color === "green",
    );
    return onlyRGB;
}

/**
 * Consumes an array of numbers, and produces a string representation of the
 * numbers being added together along with their actual sum.
 *
 * For instance, the array [1, 2, 3] would become "6=1+2+3".
 * And the array [] would become "0=0".
 */
export function makeMath(addends: number[]): string {
    const sum: number = addends.reduce(
        (num: number, currentValue: number) => num + currentValue,
        0,
    );
    if (addends.length === 0) {
        return "0=0";
    }
    const stringSum: string = sum.toString();
    const stringAddends: string[] = addends.map((num: number): string =>
        num.toString(),
    );
    const addition: string = stringAddends.join("+");
    return `${stringSum}=${addition}`;
}

/**
 * Consumes an array of numbers and produces a new array of the same numbers,
 * with one difference. After the FIRST negative number, insert the sum of all
 * previous numbers in the list. If there are no negative numbers, then append
 * the sum to the list.
 *
 * For instance, the array [1, 9, -5, 7] would become [1, 9, -5, 10, 7]
 * And the array [1, 9, 7] would become [1, 9, 7, 17]
 */
export function injectPositive(values: number[]): number[] {
    let finalValues: number[];
    const anyNegatives: boolean = values.some(
        (value: number): boolean => value < 0,
    );
    if (anyNegatives) {
        const firstNegNumber: number = values.findIndex(
            (value: number) => value < 0,
        );
        const numsToDelete: number = values.length - firstNegNumber;
        const numsToAdd: number[] = [...values];
        numsToAdd.splice(firstNegNumber, numsToDelete);
        const sum: number = numsToAdd.reduce(
            (num: number, currentValue: number) => currentValue + num,
            0,
        );
        finalValues = [...values];
        finalValues.splice(firstNegNumber + 1, 0, sum);
    } else {
        const sum: number = values.reduce(
            (value: number, currentValue: number): number =>
                value + currentValue,
            0,
        );
        finalValues = [...values];
        finalValues.push(sum);
    }

    return finalValues;
}
