# Frontend Mentor - Frontend quiz app solution

![Design preview for the FAQ accordion coding challenge](./src/assets/images/frontend-quiz.png)


### The challenge

Your users should be able to:

- Select a quiz subject
- Select a single answer from each question from a choice of four
- See an error message when trying to submit an answer without making a selection
- See if they have made a correct or incorrect choice when they submit an answer
- Move on to the next question after seeing the question result
- See a completed state with the score after the final question
- Play again to choose another subject
- View the optimal layout for the interface depending on their device's screen size
- See hover and focus states for all interactive elements on the page
- Navigate the entire app only using their keyboard
- **Bonus**: Change the app's theme between light and dark

### Links

- Solution URL: (https://github.com/Sven-27/frontend-quiz)
- Live Site URL: (https://sven-27.github.io/frontend-quiz)

## My process

### Built with

- Mobile-first workflow
- Figma
- React - JS library
- Typescript
- Tailwind - For styles
- Zustand For Statemanagement


### What I learned

Below some examples of what i learned:

- Create a proper stucture for the files and how to use components. 
- How to use Zustand and how to handle the data in there and how to use it in my components. 
- Used axios to get the data. First i put the data on render.com and got it from there. But getting it locally is better and faster in this case. So i learned to         refactor the code for that.
- Ccreate a helper function which i used in two or more places. 
- Fix bugs after the test reports gave me warnings and errors. 
- The use of react-router and how to use useParams() to get the dynamic parameter in the url. 
- Check if answer is correct or incorrect. and display that in screen. 
- How to handle the count and used zustand so it could be used everywhere.

Below is for example the helper function that i used in multiple places. 
``` 
export const getTopicByTitle = (
  questions?: ResponseAPI[],
  title?: string,
  // icon?: string
) => {
  return questions?.find(
    topic => topic.title.toLowerCase() === title?.toLowerCase()
  );
};

```

Zustand and how i fetch the questions. 

```
export const useQuestionsStore = create<ApiProps>()(
  devtools(
      (set) => ({
        questions: [],
        loading: false,
        error: null,

        // Fetch posts from API
        fetchQuestions: async () => {
          set({ loading: true, error: null });
          try {
            const response = await api.get('/data.json');
            console.log('Fetched questions:', response.data.quizzes);
            set({ questions: response.data.quizzes, loading: false });
          } catch (error) {
            set({ error: error instanceof Error ? error.message : String(error), loading: false });
            // console.error('Error fetching questions:', error);
          }
        },
      }),

  )
);

```
Zustand count function

```
export const useCountStore = create<CountStore>((set) => ({
  count: 1,
  incrementCount: () => set((state) => ({ count: state.count + 1 })),
  resetCount:() => set((state) => ({ count: state.count = 1}))
}));

```

## Author

- Frontend Mentor - (https://www.frontendmentor.io/profile/Sven-27)