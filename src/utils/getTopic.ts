import { type ResponseAPI } from '../api/api';

export const getTopicByTitle = (
  questions?: ResponseAPI[],
  title?: string,
  // icon?: string
) => {
  return questions?.find(
    topic => topic.title.toLowerCase() === title?.toLowerCase()
  );
};
