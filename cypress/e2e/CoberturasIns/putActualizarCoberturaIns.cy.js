import { jwTokens } from "../cotizador/token.cy";
describe('Validar insertar cobertura INS', () => {
    const endpoint = ''
    const endpoint_Pru = 'https://localhost:7193/api/CoberturasIns/ActualizarCoberturasINS'

    it('Insertar Cobetura', () =>{
        const coberturaInsId = '1'
        cy.wrap(jwTokens).then((token)=>{
            cy.api({
                method: 'put',
                url: `${endpoint_Pru}/${coberturaInsId}`,
                 headers:{'Authorization': `Bearer ${token.accessToken}`, 'Content-Type':'application/json'},
                body: {
                    a: "string",
                    b: "string",
                    c: "string",
                    d: "string",
                    e: "string",
                    f: "string",
                    g: "string",
                    h: "string",
                    i: "string",
                    j: "string",
                    k: "string",
                    l: "string",
                    m: "string",
                    n: "string",
                    p: "string",
                    x: "string",
                    y: "string"
                },
            }).then((respuesta)=>{
                expect(respuesta.status).to.eq(200);
                const data = JSON.stringify(respuesta.body.messages)
                expect(data).to.eq('["El registro se ha actualizado con éxito."]');
                cy.log(data)
            })
        })
    })
})
