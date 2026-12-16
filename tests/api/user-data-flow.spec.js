const { test, expect } = require('@playwright/test');

const API = 'https://dummyjson.com';

test('API - authentification et récupération de données liées', async ({ request }) => {

  // 1. Connexion : récupération du token et de l'identité
  const loginResponse = await request.post(`${API}/auth/login`, {
    data: {
      username: 'emilys',
      password: 'emilyspass',
      expiresInMins: 30
    }
  });

  expect(loginResponse.status()).toBe(200);

  const loginData = await loginResponse.json();
  const token = loginData.accessToken;
  const userId = loginData.id;

  expect(token).toBeTruthy();
  expect(userId).toBe(1);

  // 2. Récupération du profil avec le token
  const profileResponse = await request.get(`${API}/auth/me`, {
    headers: {
      Authorization: `Bearer ${token}`
    }
  });

  expect(profileResponse.status()).toBe(200);

  const profile = await profileResponse.json();

  expect(profile.id).toBe(userId);
  expect(profile.username).toBe('emilys');

  // 3. Récupération des publications de cet utilisateur
  const postsResponse = await request.get(
    `${API}/posts/user/${profile.id}?limit=10`
  );

  expect(postsResponse.status()).toBe(200);

  const postsData = await postsResponse.json();

  expect(postsData.posts.length).toBeGreaterThan(0);

  // Vérification de la relation entre les publications et l'utilisateur
  for (const post of postsData.posts) {
    expect(post.userId).toBe(profile.id);
  }

  const firstPost = postsData.posts[0];

  // 4. Récupération d'un commentaire et extraction de ses données
  const commentsResponse = await request.get(`${API}/comments?limit=1`);

  expect(commentsResponse.status()).toBe(200);

  const commentsData = await commentsResponse.json();
  const comment = commentsData.comments[0];

  expect(comment).toBeTruthy();

  const postId = comment.postId;
  const commenterId = comment.user.id;

  // 5. Récupération de la publication associée au commentaire
  const postResponse = await request.get(`${API}/posts/${postId}`);

  expect(postResponse.status()).toBe(200);

  const relatedPost = await postResponse.json();

  expect(relatedPost.id).toBe(postId);

  // 6. Récupération du profil du commentateur
  const commenterResponse = await request.get(`${API}/users/${commenterId}`);

  expect(commenterResponse.status()).toBe(200);

  const commenter = await commenterResponse.json();

  expect(commenter.id).toBe(commenterId);
  expect(commenter.username).toBe(comment.user.username);

  // Affichage des données réellement récupérées
  console.log({
    authenticatedUser: profile.username,
    userPostsCount: postsData.total,
    firstPostTitle: firstPost.title,
    comment: comment.body,
    relatedPostTitle: relatedPost.title,
    commenter: commenter.firstName + ' ' + commenter.lastName
  });
});