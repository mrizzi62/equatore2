function richiediInformazioni(){
    var richiedi_form = document.getElementById('richiedi_informazioni_form');
    if(richiedi_form.style.display == 'none'){
        richiedi_form.style.display = 'block';
    }else{
        richiedi_form.style.display = 'none';
    }
}