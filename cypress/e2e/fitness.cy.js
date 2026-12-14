// Cada prueba parte desde cero: Cypress limpia el localStorage entre pruebas
describe('Fitness Renato - Pruebas E2E', () => {
  beforeEach(() => {
    cy.visit('/');
  });

  it('muestra la página de inicio y navega a los entrenamientos', () => {
    cy.contains('h1', 'Fitness Renato').should('be.visible');
    cy.get('nav').contains('Mi plan (0)');

    cy.contains('Ver entrenamientos').click();

    cy.url().should('include', '#/entrenamientos');
    cy.contains('h1', 'Entrenamientos').should('be.visible');
    cy.get('[data-testid="entrenamiento-card"]').should('have.length', 6);
  });

  it('filtra los entrenamientos por categoría', () => {
    cy.get('nav').contains('Entrenamientos').click();

    cy.get('select').select('Cardio');
    cy.get('[data-testid="entrenamiento-card"]').should('have.length', 2);
    cy.contains('Carrera continua').should('be.visible');
    cy.contains('Bicicleta estática').should('be.visible');

    cy.get('select').select('Todas');
    cy.get('[data-testid="entrenamiento-card"]').should('have.length', 6);
  });

  it('muestra el detalle de un entrenamiento con sus ejercicios y calorías', () => {
    cy.get('nav').contains('Entrenamientos').click();
    cy.contains('[data-testid="entrenamiento-card"]', 'Fuerza tren inferior')
      .contains('Ver detalle')
      .click();

    cy.contains('h1', 'Fuerza tren inferior').should('be.visible');
    cy.contains('Calorías quemadas: 400 kcal');
    cy.get('tbody tr').should('have.length', 4);
    cy.contains('td', 'Sentadillas');

    cy.contains('Volver a entrenamientos').click();
    cy.contains('h1', 'Entrenamientos').should('be.visible');
  });

  it('agrega un entrenamiento al plan y lo marca como completado', () => {
    cy.visit('/#/entrenamientos/3');
    cy.contains('button', 'Agregar a mi plan').click();
    cy.contains('button', 'Quitar de mi plan');
    cy.get('nav').contains('Mi plan (1)').click();

    cy.get('[data-testid="plan-item"]').should('have.length', 1);
    cy.contains('0 de 1 completados (0%)');

    cy.get('[data-testid="plan-item"]').find('input[type="checkbox"]').check();
    cy.contains('1 de 1 completados (100%)');

    cy.contains('button', 'Quitar').click();
    cy.contains('Aún no agregas entrenamientos a tu plan.');
  });

  it('muestra un error cuando el entrenamiento no existe', () => {
    cy.visit('/#/entrenamientos/999');

    cy.get('[role="alert"]').should('contain', 'El entrenamiento no existe.');
  });
});
