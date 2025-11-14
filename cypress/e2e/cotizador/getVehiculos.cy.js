import { jwTokens } from "./token.cy";
describe('Validar busqueda de vehiculo', ()=>{
    const endpoint = 'https://gpapimanagement.azure-api.net/api/PurdySeguros/api/Vehiculo/GetVehicle'
    const endpoint_Pru='https://localhost:7193/api/Persona/GetPersonaByCId'

    it('Busqueda de vehiculo por motor', () =>{
        const motor = '2AZH777730'
        cy.wrap(jwTokens).then((token) =>{
            cy.api({
                url: `${endpoint}?pMotor=${motor}`,
                headers:{
                    Authorization: `Bearer ${token.Authorization}`
                }
            }).then((respuesta) =>{
                const data = JSON.stringify(respuesta.body);
                expect(respuesta.status).to.eq(200);
                expect(respuesta.body).not.empty;
                cy.log(data)
            })
        })
    })


    it('Busqueda de vehiculo por placa', () =>{
        const placa = 'BYQ646'
        cy.wrap(jwTokens).then((token) =>{
            cy.api({
                url: `${endpoint}?Pplaca=${placa}`,
                headers:{
                    Authorization: `Bearer ${token.Authorization}`
                }
            }).then((respuesta) =>{
                const data = JSON.stringify(respuesta.body);
                expect(respuesta.status).to.eq(200);
                expect(respuesta.body).not.empty;
                cy.log(data)
            })
        })
    })

    it('Busqueda de vehiculo por chasis', () =>{
        const chasis = 'JTEBY25J500059409'
        cy.wrap(jwTokens).then((token) =>{
            cy.api({
                url: `${endpoint}?PChasis=${chasis}`,
                headers:{
                    Authorization: `Bearer ${token.Authorization}`
                }
            }).then((respuesta) =>{
                const data = JSON.stringify(respuesta.body);
                expect(respuesta.status).to.eq(200);
                expect(respuesta.body).not.empty;
                cy.log(data)
            })
        })
    })
});