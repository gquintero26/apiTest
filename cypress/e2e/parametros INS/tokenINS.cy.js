describe('Generar token para INS', () => {
    const endpoint='https://apiintegracion.ins-cr.com/v1/connect/token'

    it('Generar token para INS',{env:{hideCredentials:true}}, () => {
        const data ={
            "grand_type": "client_credentials",
            "client_id": "3101343834",
            "client_secret": "1fe4d881-7095-7fe3-8aaa-bea6d08cdade",
        }

        cy.api({
            method:'POST',
            url:endpoint,
            headers:{'Content-Type':'application/json'}, 
            body:data
        }).then((respuesta) => {
            expect(respuesta.status).to.equal(200);
            
            // Obtener el access_token del response de la llamada a la API
            let accessToken= respuesta.body.access_token; 
         })
     });
});