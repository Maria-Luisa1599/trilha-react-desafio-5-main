import { api } from '../services/api'

export const getPosts = async () => {
    const {data} = await api.get('/posts'); 

    if(data){
        return data;
    }

    return []
}

export const getPostBySlug = async (id) => {
  const { data } = await api.get(`/posts?id=eq.${id}&limit=1`);

  const post = data[0];

  return {
    title: post.title,
    description: post.description,
    body: post.body
  };
};