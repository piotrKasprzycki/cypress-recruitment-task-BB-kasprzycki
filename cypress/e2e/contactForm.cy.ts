import { homePage } from "../support/pages/homePage";
import { generateContactData } from '../fixtures/contactData';

describe('Contact Form', () => {

  it('should successfully submit the contact form and verify API payload', () => {
    const formData = generateContactData();
    cy.log('**Generated Test Data:** \n' + JSON.stringify(formData));
    cy.intercept('POST', '**/message').as('postMessage');

    homePage.visit();
    homePage.fillContactForm(formData);
    homePage.submitForm();
    homePage.verifySuccessMessage(formData.name, formData.subject);

    cy.wait('@postMessage').then((interception) => {
      expect(interception.response).to.exist;
      expect(interception.response?.statusCode).to.eq(200);

      const requestBody = interception.request.body;
      expect(requestBody.name).to.eq(formData.name);
      expect(requestBody.email).to.eq(formData.email);
      expect(requestBody.phone).to.eq(formData.phone);
      expect(requestBody.subject).to.eq(formData.subject);
      expect(requestBody.description).to.eq(formData.description);
    });
  });
});