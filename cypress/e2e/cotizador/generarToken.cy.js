describe('Generar tokken', () => {
  const endpoint='https://api-pms.grupopurdy.com/api/auth/Login/authenticate'

  it('Generar tokens', { env: { hideCredentials: true } },  () => {
    const  data ={
        "userName": "SAIS_GPM",
        "password":"87Ek82cs2$&5"
    }
   
    cy.api({
      method: 'POST',
      url: endpoint,
      body: data
    }).then((respuesta) => {
      const data = JSON.stringify(respuesta.body)
      const jwtoken =  data.match(/\"jwToken\":\s?\"(.*)\"/);
      const regex = /jwToken":"([^"]+)"/g;
      let match;
      const jwTokens = [];  
      while ((match = regex.exec(jwtoken)) !== null) {
        jwTokens.push(match[1]);
      }
      expect(respuesta.status).to.eq(200);
      cy.log(data)
      const jwTokensString = jwTokens.join('\n');
      cy.log(jwTokensString)
    })
    
  })
  })
