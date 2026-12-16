const { test, expect } = require('@playwright/test');

const API_URL = 'https://dummyjson.com';
const REQUEST_TIMEOUT = 15000;

const postData = {
  userId: 1,
  title: 'Test API Playwright',
  body: 'Apprentissage des méthodes HTTP'
};

test.describe('Tests API REST - DummyJSON', () => {

  // GET : récupérer un post existant.
  test('GET - Retrieve a post', async ({ request }) => {
    const response = await request.get(`${API_URL}/posts/1`, {
      timeout: REQUEST_TIMEOUT
    });

    expect(response.status()).toBe(200);

    const body = await response.json();

    expect(body.id).toBe(1);
    expect(body.userId).toBe(121);
    expect(body.title).toBeTruthy();
    expect(body.body).toBeTruthy();
  });

  // POST : créer un nouveau post.
  test('POST - Create a new post', async ({ request }) => {
    const response = await request.post(`${API_URL}/posts/add`, {
      data: postData,
      timeout: REQUEST_TIMEOUT
    });

    expect(response.status()).toBe(200);

    const body = await response.json();

    expect(body.id).toBeGreaterThan(0);
    expect(body.title).toBe(postData.title);
    expect(body.body).toBe(postData.body);
    expect(body.userId).toBe(postData.userId);
  });

  // PUT : remplacer les données d'un post.
  test('PUT - Replace an existing post', async ({ request }) => {
    const response = await request.put(`${API_URL}/posts/1`, {
      data: postData,
      timeout: REQUEST_TIMEOUT
    });

    expect(response.status()).toBe(200);

    const body = await response.json();

    expect(body.id).toBe(1);
    expect(body.title).toBe(postData.title);
    expect(body.body).toBe(postData.body);
    expect(body.userId).toBe(postData.userId);
  });

  // PATCH : modifier uniquement le titre d'un post.
  test('PATCH - Partially update a post', async ({ request }) => {
    const updatedTitle = 'Titre modifié avec PATCH';

    const response = await request.patch(`${API_URL}/posts/1`, {
      data: {
        title: updatedTitle
      },
      timeout: REQUEST_TIMEOUT
    });

    expect(response.status()).toBe(200);

    const body = await response.json();

    expect(body.id).toBe(1);
    expect(body.title).toBe(updatedTitle);
    expect(body.body).toBeTruthy();
  });

  // DELETE : supprimer un post.
  test('DELETE - Delete an existing post', async ({ request }) => {
    const response = await request.delete(`${API_URL}/posts/1`, {
      timeout: REQUEST_TIMEOUT
    });

    expect(response.status()).toBe(200);

    const body = await response.json();

    expect(body.id).toBe(1);
    expect(body.isDeleted).toBe(true);
    expect(body.deletedOn).toBeTruthy();
  });

});