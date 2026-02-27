function Endereco(estado, cidade, rua, numero){
    this.estado = estado
    this.cidade = cidade
    this.rua = rua
    this.numero = numero

    this.getEstado = function(){
        return this.estado
    }
    this.setEstado = function(estado){
        this.estado = estado
    }

    this.getCidade = function(){
        return this.cidade
    }
    this.setCidade = function(cidade){
        this.cidade = cidade
    }

    this.getRua = function(){
        return this.rua
    }
    this.setRua = function(rua){
        this.rua = rua
    }

    this.getNumero = function(){
        return this.numero
    }
    this.setNumero = function(numero){
        this.numero = numero
    }
}

function TelefoneCelular(ddd, numeroTel){
    this.ddd = ddd
    this.numeroTel = numeroTel

    this.getDdd = function(){
        return this.ddd
    }
    this.setDdd = function(ddd){
        this.ddd = ddd
    }

    this.getNumeroTel = function(){
        return this.numeroTel
    }
    this.setNumeroTel = function(numeroTel){
        this.numeroTel = numeroTel
    }
}

function Cliente(nome, telefoneCelular, email, endereco){
    this.nome = nome
    this.telefoneCelular = telefoneCelular
    this.email = email
    this.endereco = endereco

    this.getNome = function(){
        return this.nome
    }
    this.setNome = function(nome){
        this.nome = nome
    }

    this.getEmail = function(){
        return this.email
    }
    this.setEmail = function(email){
        this.email = email
    }

    this.getCliente = function(){
        let forma =`
        ----------------------
        Informações do Cliente:
        ${this.nome}
        ----------------------
        Telefone:
        DDD: ${this.telefoneCelular.getDdd()}
        Número: ${this.telefoneCelular.getNumeroTel()}
        ----------------------
        Endereço:
        Rua: ${this.endereco.getRua()}
        Número: ${this.endereco.getNumero()}
        Cidade: ${this.endereco.getCidade()}
        Estado: ${this.endereco.getEstado()}
        ----------------------
        E-mail: ${this.email}
        `
        return forma
    }
}

function ordenaListaCliente (cliente_lista){
    let nome_lista = []
    for (let i = 0; i < cliente_lista.length; i++){
        nome_lista.push(cliente_lista[i].getNome())
    }
    return nome_lista.sort()
}

let telefone1 = new TelefoneCelular('12', '982775934')
let endereco1 = new Endereco('SP', 'São José dos Campos', 'Rua do Python', '256')
let cliente1 = new Cliente('Fernando Masanori', telefone1, 'fmasanori@gmail.com', endereco1)

let telefone2 = new TelefoneCelular('12', '123456789')
let endereco2 = new Endereco('SP', 'São José dos Campos', 'Vila Corinthians', '12')
let cliente2 = new Cliente('Reinaldo Arakaki', telefone2, 'reinaldo.arakaki@gmail.com', endereco2)

//Cadastrando um professor muito top
let telefone3 = new TelefoneCelular('91', '987654321')
let endereco3 = new Endereco('PA', 'Belém', 'Av. Alm. Barroso', '654')
let cliente3 = new Cliente('Gerson Penha', telefone3, 'gersonpenha@gmail.com', endereco3)

let cliente_lista = [cliente1, cliente2, cliente3]
console.log(ordenaListaCliente(cliente_lista))