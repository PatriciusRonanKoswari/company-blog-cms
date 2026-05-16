export type ArticleStatus = "draft" | "published";

export type Article = {
  id: string;
  title: string;
  content: string;
  category: string;
  author: string;
  status: ArticleStatus;
  createdAt: string;
  updatedAt: string;
};

export type ArticleFormValues = {
  title: string;
  content: string;
  category: string;
  author: string;
  status: ArticleStatus;
};