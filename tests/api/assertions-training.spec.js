const { test, expect } = require('@playwright/test');

test('Training - API assertions', async ({ request }) => {

  // 1. Appel API
  const response = await request.get('https://dummyjson.com/users/1');
  expect(response.status()).toBe(200);

  // 2. Extraction des données
  const user = await response.json();

  // 3. Comparaison de valeurs
  expect(user.id).toBe(1);

  const expectedUser = {
    id: user.id,
    firstName: user.firstName,
    age: user.age
  };

  expect({
    id: user.id,
    firstName: user.firstName,
    age: user.age
  }).toEqual(expectedUser);

  expect({
    id: user.id,
    firstName: user.firstName,
    age: user.age
  }).toStrictEqual(expectedUser);

  // 4. Comparaison de nombres
  expect(user.age).toBeGreaterThan(18);
  expect(user.age).toBeGreaterThanOrEqual(28);
  expect(user.age).toBeLessThan(100);
  expect(user.age).toBeLessThanOrEqual(29);
  expect(0.1 + 0.2).toBeCloseTo(0.3);

  // 5. Valeurs logiques
  expect(user.firstName).toBeTruthy();
  expect(user.middleName).toBeFalsy();

  const middleName = null;
  expect(middleName).toBeNull();

  expect(user.middleName).toBeUndefined();
  expect(user.firstName).toBeDefined();

  // 6. Textes
  expect(user.firstName).toContain('Emily');
  expect(user.email).toMatch(/@/);
  expect(user.firstName).toHaveLength(5);

  // 7. Propriétés et tableaux
  expect(user).toHaveProperty('firstName');
  expect([{ id: user.id }]).toContainEqual({ id: 1 });

  // 8. Négation
  expect(user.id).not.toBe(2);
});