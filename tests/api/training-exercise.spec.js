
const { test, expect } = require('@playwright/test');

test('Training - retrieve and reuse API data', async ({ request }) => {

  // ÉTAPE 1 : Récupérer la liste des produits
  // On envoie une requête HTTP GET à l'API.
  // La réponse du serveur est stockée dans la variable response.
  const response = await request.get(
    'https://dummyjson.com/products/'
  );


  // ÉTAPE 2 : Vérifier le succès de la première requête
  // status() récupère le code HTTP de la réponse.
  // 200 signifie que la requête a réussi.
  expect(response.status()).toBe(200);


  // ÉTAPE 3 : Récupérer les données de la réponse
  // json() convertit la réponse HTTP en objet JavaScript exploitable.
  // data contient notamment le tableau des produits.
  const data = await response.json();

  // products[0] permet de récupérer le premier produit du tableau.
  // firstProduct contient toutes les informations de ce produit.
  const firstProduct = data.products[0];


  // ÉTAPE 4 : Extraire l'identifiant du premier produit
  // id est une propriété de l'objet firstProduct.
  // On stocke sa valeur dans productId pour la réutiliser.
  const productId = firstProduct.id;


  // ÉTAPE 5 : Appeler l'endpoint individuel avec cet identifiant
  // On construit une nouvelle URL en insérant productId.
  // L'API retourne alors les détails du produit demandé.
  const productResponse = await request.get(
    `https://dummyjson.com/products/${productId}`
  );


  // ÉTAPE 6 : Vérifier le succès de la deuxième requête
  // On vérifie que le produit individuel a bien été retrouvé.
  expect(productResponse.status()).toBe(200);


  // ÉTAPE 7 : Récupérer les données du produit individuel
  // On convertit la deuxième réponse HTTP en objet JavaScript.
  const productData = await productResponse.json();


  // ÉTAPE 8 : Vérifier la cohérence des données
  // On compare l'identifiant initial avec celui retourné
  // par la deuxième requête.
  // toBe() vérifie que les deux valeurs sont identiques.
  expect(productData.id).toBe(productId);

});
