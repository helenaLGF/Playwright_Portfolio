const { test, expect } = require('@playwright/test');

// URL de l'API REST de démonstration.
const API_URL = 'https://jsonplaceholder.typicode.com';

// Données communes pour les tests d'écriture.
const postData = {
  userId: 1,
  title: 'Test API Playwright',
  body: 'Apprentissage des méthodes HTTP'
};

test.describe('Tests API REST - JSONPlaceholder', () => {

  // POST : créer une ressource.
  test('POST - Create a new post', async ({ request }) => {

    const response = await request.post(`${API_URL}/posts`, {
      data: postData
    });

    expect(response.status()).toBe(201);

    const body = await response.json();

    expect(body.id).toBe(101);
    expect(body.title).toBe(postData.title);
    expect(body.body).toBe(postData.body);
    expect(body.userId).toBe(1);
  });

  // GET : récupérer une ressource existante.
  test('GET - Retrieve a post', async ({ request }) => {

    const response = await request.get(`${API_URL}/posts/1`);

    expect(response.status()).toBe(200);

    const body = await response.json();

    expect(body.id).toBe(1);
    expect(body.userId).toBe(1);
    expect(body.title).toBeTruthy();
    expect(body.body).toBeTruthy();
  });

  // PUT : remplacer entièrement une ressource.
  test('PUT - Replace an existing post', async ({ request }) => {

    const response = await request.put(`${API_URL}/posts/1`, {
      data: {
        ...postData,
        id: 1
      }
    });

    expect(response.status()).toBe(200);

    const body = await response.json();

    expect(body.id).toBe(1);
    expect(body.title).toBe(postData.title);
    expect(body.body).toBe(postData.body);
    expect(body.userId).toBe(1);
  });

  // PATCH : modifier partiellement une ressource.
  test('PATCH - Update part of an existing post', async ({ request }) => {

    const response = await request.patch(`${API_URL}/posts/1`, {
      data: {
        title: 'Titre modifié avec PATCH'
      }
    });

    expect(response.status()).toBe(200);

    const body = await response.json();

    expect(body.id).toBe(1);
    expect(body.title).toBe('Titre modifié avec PATCH');
  });

  // DELETE : supprimer une ressource.
  test('DELETE - Delete an existing post', async ({ request }) => {

    const response = await request.delete(`${API_URL}/posts/1`);

    expect(response.status()).toBe(200);

    const body = await response.json();

    expect(body).toEqual({});
  });

});