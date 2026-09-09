import { Answer } from "./interfaces/answer";
import { Question, QuestionType } from "./interfaces/question";
import { duplicateQuestion, makeBlankQuestion } from "./objects";

/**
 * Consumes an array of questions and returns a new array with only the questions
 * that are `published`.
 */
export function getPublishedQuestions(questions: Question[]): Question[] {
    const onlyPublished: Question[] = questions.filter(
        (question: Question): boolean => question.published,
    );
    return onlyPublished;
}

/**
 * Consumes an array of questions and returns a new array of only the questions that are
 * considered "non-empty". An empty question has an empty string for its `body` and
 * `expected`, and an empty array for its `options`.
 */
export function getNonEmptyQuestions(questions: Question[]): Question[] {
    const nonEmpty: Question[] = questions.filter(
        (question: Question): boolean =>
            question.body !== "" ||
            question.expected !== "" ||
            question.options.length !== 0,
    );
    return nonEmpty;
}

/***
 * Consumes an array of questions and returns the question with the given `id`. If the
 * question is not found, return `null` instead.
 */
export function findQuestion(
    questions: Question[],
    id: number,
): Question | null {
    const questionFound: number = questions.findIndex(
        (question: Question): boolean => question.id === id,
    );
    return questionFound === -1 ? null : questions[questionFound];
}

/**
 * Consumes an array of questions and returns a new array that does not contain the question
 * with the given `id`.
 */
export function removeQuestion(questions: Question[], id: number): Question[] {
    const questionWithoutId: Question[] = questions.filter(
        (question: Question): boolean => question.id !== id,
    );
    return questionWithoutId;
}

/***
 * Consumes an array of questions and returns a new array containing just the names of the
 * questions, as an array.
 */
export function getNames(questions: Question[]): string[] {
    const justNames: string[] = questions.map(
        (question: Question): string => question.name,
    );
    return justNames;
}

/***
 * Consumes an array of questions and returns the sum total of all their points added together.
 */
export function sumPoints(questions: Question[]): number {
    const sum: number = questions
        .map((question: Question): number => question.points)
        .reduce(
            (points: number, currentPoints: number): number =>
                points + currentPoints,
            0,
        );
    return sum;
}

/***
 * Consumes an array of questions and returns the sum total of the PUBLISHED questions.
 */
export function sumPublishedPoints(questions: Question[]): number {
    const sum: number = questions
        .filter((question: Question): boolean => question.published)
        .map((question: Question): number => question.points)
        .reduce(
            (points: number, currentPoints: number): number =>
                points + currentPoints,
            0,
        );
    return sum;
}

/***
 * Consumes an array of questions, and produces a Comma-Separated Value (CSV) string representation.
 * A CSV is a type of file frequently used to share tabular data; we will use a single string
 * to represent the entire file. The first line of the file is the headers "id", "name", "options",
 * "points", and "published". The following line contains the value for each question, separated by
 * commas. For the `options` field, use the NUMBER of options.
 *
 * Here is an example of what this will look like (do not include the border).
 *`
id,name,options,points,published
1,Addition,0,1,true
2,Letters,0,1,false
5,Colors,3,1,true
9,Shapes,3,2,false
` *
 * Check the unit tests for more examples!
 */
export function toCSV(questions: Question[]): string {
    return `id,name,options,points,published${questions.map((question: Question): string => `\n${question.id},${question.name},${question.options.length},${question.points},${question.published}`).join("")}`;
}

/**
 * Consumes an array of Questions and produces a corresponding array of
 * Answers. Each Question gets its own Answer, copying over the `id` as the `questionId`,
 * making the `text` an empty string, and using false for both `submitted` and `correct`.
 */
export function makeAnswers(questions: Question[]): Answer[] {
    const answers: Answer[] = questions.map(
        (question: Question): Answer => ({
            questionId: question.id,
            text: "",
            submitted: false,
            correct: false,
        }),
    );
    return answers;
}

/***
 * Consumes an array of Questions and produces a new array of questions, where
 * each question is now published, regardless of its previous published status.
 */
export function publishAll(questions: Question[]): Question[] {
    const allPublished: Question[] = questions.map(
        (question: Question): Question => ({ ...question, published: true }),
    );
    return allPublished;
}

/***
 * Consumes an array of Questions and produces whether or not all the questions
 * are the same type. They can be any type, as long as they are all the SAME type.
 */
export function sameType(questions: Question[]): boolean {
    const types: QuestionType[] = questions.map(
        (question: Question): QuestionType => question.type,
    );
    const isSameType: boolean = types.every(
        (type: QuestionType): boolean => type === types[0],
    );
    return isSameType;
}

/***
 * Consumes an array of Questions and produces a new array of the same Questions,
 * except that a blank question has been added onto the end. Reuse the `makeBlankQuestion`
 * you defined in the `objects.ts` file.
 */
export function addNewQuestion(
    questions: Question[],
    id: number,
    name: string,
    type: QuestionType,
): Question[] {
    const newQuestion: Question = makeBlankQuestion(id, name, type);
    const newQuestions: Question[] = [...questions, newQuestion];
    return newQuestions;
}

/***
 * Consumes an array of Questions and produces a new array of Questions, where all
 * the Questions are the same EXCEPT for the one with the given `targetId`. That
 * Question should be the same EXCEPT that its name should now be `newName`.
 */
export function renameQuestionById(
    questions: Question[],
    targetId: number,
    newName: string,
): Question[] {
    const renamedQuestion: Question[] = questions.map(
        (question: Question): Question =>
            question.id === targetId ?
                { ...question, name: newName }
            :   { ...question },
    );
    return renamedQuestion;
}

/***
 * Consumes an array of Questions and produces a new array of Questions, where all
 * the Questions are the same EXCEPT for the one with the given `targetId`. That
 * Question should be the same EXCEPT that its `type` should now be the `newQuestionType`
 * AND if the `newQuestionType` is no longer "multiple_choice_question" than the `options`
 * must be set to an empty list.
 */
export function changeQuestionTypeById(
    questions: Question[],
    targetId: number,
    newQuestionType: QuestionType,
): Question[] {
    const questionChanged: Question[] = questions.map(
        (question: Question): Question =>
            question.id === targetId ?
                newQuestionType === "short_answer_question" ?
                    { ...question, options: [], type: newQuestionType }
                :   { ...question, type: newQuestionType }
            :   { ...question },
    );
    return questionChanged;
}
/**
 * Helper function for editOption that inserts a new option into the given options array.
 */
export function addNewOption(options: string[], targetOptionIndex: number, newOption: string):string[]{
    const newOptions: string[] = [...options];
    if(targetOptionIndex === -1){
        newOptions.splice(newOptions.length, 0, newOption);
    }
    else{
        newOptions.splice(targetOptionIndex, 1, newOption);
    }
    return newOptions;
}
/**
 * Consumes an array of Questions and produces a new array of Questions, where all
 * the Questions are the same EXCEPT for the one with the given `targetId`. That
 * Question should be the same EXCEPT that its `option` array should have a new element.
 * If the `targetOptionIndex` is -1, the `newOption` should be added to the end of the list.
 * Otherwise, it should *replace* the existing element at the `targetOptionIndex`.
 *
 * Remember, if a function starts getting too complicated, think about how a helper function
 * can make it simpler! Break down complicated tasks into little pieces.
 */
export function editOption(
    questions: Question[],
    targetId: number,
    targetOptionIndex: number,
    newOption: string,
): Question[] {
    const editedOptionsQuestions:Question[] = questions.map((question:Question):Question => question.id === targetId ? ({...question, options: addNewOption(question.options, targetOptionIndex, newOption)}) : ({...question}));
    return editedOptionsQuestions;
}


/***
 * Consumes an array of questions, and produces a new array based on the original array.
 * The only difference is that the question with id `targetId` should now be duplicated, with
 * the duplicate inserted directly after the original question. Use the `duplicateQuestion`
 * function you defined previously; the `newId` is the parameter to use for the duplicate's ID.
 */
export function duplicateQuestionInArray(
    questions: Question[],
    targetId: number,
    newId: number,
): Question[] {
    const questionDuplicatedIndex:number = questions.findIndex((question:Question) => question.id === targetId);

    const duplicatedQuestion:Question = duplicateQuestion(newId, questions[questionDuplicatedIndex]);
    const newQuestions:Question[] = [...questions];
    newQuestions.splice(questionDuplicatedIndex+1,0,duplicatedQuestion);

    return newQuestions;
}
