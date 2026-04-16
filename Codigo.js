function doGet(e) {
  var nombreInvitado = e.parameter.n || "Invitado Especial"; 
  var tmp = HtmlService.createTemplateFromFile('Index');
  tmp.nombre = nombreInvitado;
  return tmp.evaluate()
    .setTitle("Nuestra Historia | Chris & Karla")
    .addMetaTag('viewport', 'width=device-width, initial-scale=1');
}
