export class HomePage {

  private elements = {
    nameInput: () => cy.get('[data-testid="ContactName"]'),
    emailInput: () => cy.get('[data-testid="ContactEmail"]'),
    phoneInput: () => cy.get('[data-testid="ContactPhone"]'),
    subjectInput: () => cy.get('[data-testid="ContactSubject"]'),
    descriptionInput: () => cy.get('[data-testid="ContactDescription"]'),
    contactSection: () => cy.get('#contact'),
    submitBtn: () => cy.contains('#contact button', 'Submit'),
  };

  visit() {
    cy.visit('/');
  }

  fillContactForm(data: { name: string; email: string; phone: string; subject: string; description: string }) {
    this.elements.nameInput().type(data.name);
    this.elements.emailInput().type(data.email);
    this.elements.phoneInput().type(data.phone);
    this.elements.subjectInput().type(data.subject);
    this.elements.descriptionInput().type(data.description);
  }

  submitForm() {
    this.elements.submitBtn().click();
  }

 verifySuccessMessage(name: string, subject: string) {
    this.elements.contactSection().within(() => {
      
      cy.contains(`Thanks for getting in touch ${name}!`)
        .should('be.visible');

      cy.contains(subject)
        .should('be.visible');
    });
}}

export const homePage = new HomePage();