import { jwTokens } from "../cotizador/token.cy";
describe('Validar insertar cobertura INS', () => {
    const endpoint = ''
    const endpoint_Pru = 'https://localhost:7193/api/CoberturasIns/InsertCoberturasINS'

    it('Insertar Cobetura', () =>{
        cy.wrap(jwTokens).then((token)=>{
            cy.api({
                method: 'post',
                url: endpoint_Pru,
                 headers:{'Authorization': `Bearer ${token.accessToken}`, 'Content-Type':'application/json'},
                body: {
                    paquete: '0',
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
                    y: "string",
                    paqueteNombre: "string",
                    descripcion: "string"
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
