import { jwTokens } from './token.cy.js';
describe("Validar tipo de moneda",() =>
{

    const endpoint='https://gpapimanagement.azure-api.net/api/PurdySeguros/api/Monedas/GetMonedas'
    const endpoint_Pru='https://localhost:7193/api/Monedas/GetMonedas'


    it('Verificar moneda Colones ', () => {
        const parametro='cId';
        const categoria='1';
        const moneda='COLONES';
        cy.wrap(jwTokens).then((token) =>{
            cy.api({
                url: `${endpoint}?${parametro}=${categoria}`,
                headers: {
                    Authorization: `Bearer ${token.Authorization}`
                  }
            }).then((respuesta) => {
                const data = JSON.stringify(respuesta.body.data)
                
                cy.log(data);
                
                // Verificar que respuesta.body.data sea un array
                expect(respuesta.body.data).to.be.an('array');
    
                // Verificar que el primer elemento del array tenga la propiedad 'cNombre'
                expect(respuesta.body.data[0]).to.have.property('cNombre');
    
                // Acceder a la propiedad 'cNombre' del primer elemento del array
                const cNombre = respuesta.body.data[0].cNombre;
    
                // Verificar el tipo y el valor de 'cNombre'
                expect(typeof cNombre).to.eq('string');
                expect(cNombre).to.eq(moneda);
            })
        })
        
    });

    it('Verificar moneda dolar ', () => {
        const parametro='cId';
        const categoria='2';
        const moneda='DOLARES';
        cy.wrap(jwTokens).then((token) =>{
            cy.api({
                url: `${endpoint}?${parametro}=${categoria}`,
                headers: {
                    Authorization: `Bearer ${token.Authorization}`
                  }
            }).then((respuesta) => {
            const data = JSON.stringify(respuesta.body.data)
            cy.log(data);
            
            // Verificar que respuesta.body.data sea un array
            expect(respuesta.body.data).to.be.an('array');

            // Verificar que el primer elemento del array tenga la propiedad 'cNombre'
            expect(respuesta.body.data[0]).to.have.property('cNombre');

            // Acceder a la propiedad 'cNombre' del primer elemento del array
            const cNombre = respuesta.body.data[0].cNombre;

            // Verificar el tipo y el valor de 'cNombre'
            expect(typeof cNombre).to.eq('string');
            expect(cNombre).to.eq(moneda);
            })
        })
    });
 });