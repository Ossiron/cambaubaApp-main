import { Alert, Platform } from "react-native";

const alert = (Platform.OS === 'web') && ((t,d) => {window.alert([t,d].filter(Boolean).join('\n'))}) || Alert.alert;


var itens=null;
var emprestimos=null;

var stats={
  'bs':[[1, 3, 1763760377, 2, 1, 0, 1], [1, 3, 1763760462, 2, 0, 0, 2], [0, 1, 1763839268, 1, 1, 0, 3], [4, 0, 1763863752, 3, 0, 0, 4]]
};

var token=null;

//shoutout to C and C++
var definitions = {
  'REGISTER':0,
  'ASK':1,
  'PROMOTE':2,
  'REPLY':3,
  'REMOVE':4
};

const end = 'http://127.0.0.1:3000';
//const end = '//10.0.2.2:98/'

async function sendQuery(q, er) {
  const timeout = 5000;
  const retries = 5;
  
  let controller;
  for (let i=0;i<retries;i++) {
    let t;
    try {
      if (!controller) controller = new AbortController();
        t=setTimeout(() => {
          controller.abort();
      }, timeout);


      let r = await fetch(end, {
        method: 'POST',
        body: JSON.stringify({
          query:q,
          expectResponse:er,
        }),
      })//.then((data) => (r.text()))
      let text = await r.text();
      //console.log(text)

      let resp = JSON.parse(text);
      console.log(resp)
      let s = resp['success'];
      let ls = resp['response'];

      console.log('QUERY `',q,'` SUCCESFUL!');
      return {
        'resp':ls,
        's':s};
    } catch (e) {
      console.log('QUERY `',q,'` ERROR: ',e);
      clearTimeout(t);
    }
  }
  let resp = {'resp':'Ran out of retries and timeouts',
    's':false,
  };
  return resp;
};

async function commitQuery(q, error) {
  const q1 = "BEGIN TRANSACTION;";
  const q2 = "COMMIT;";
  const cancel="ROLLBACK;";

  sendQuery(q1, false).then((resp) => { //QUERY 1 START

      if (resp['s'] == false) { 
      console.log((error.concat('`q1`: ')), resp['resp']);
      sendQuery(cancel, false);
      } else {
        sendQuery(q, false).then((resp2) => { //QUERY 2 START

        if (resp2['s'] == false) {
        console.log((error.concat('`q`: ')), resp2['resp']);
        sendQuery(cancel, false);
        } else {
          sendQuery(q2, false).then((resp3) => { //QUERY 3 START

          if (resp3['s'] == false) {
          console.log((error.concat('`q2`: ')), resp3['resp']);
          sendQuery(cancel, false);
          } else {

          }}).catch((e) => { //QUERY 3 END
          console.log(('FUNCTION_'.concat((error.concat('`q2`: ')))), e);
          sendQuery(cancel, false);

        });
        }}).catch((e) => { //QUERY 2 END
        console.log(('FUNCTION_'.concat((error.concat('`q`: ')))), e);
        sendQuery(cancel, false);

      });
      }}).catch((e) => { //QUERY 1 END
        console.log(('FUNCTION_'.concat((error.concat('`q1`: ')))), e);
        sendQuery(cancel, false);

      });
}

//ação, id do ator, id do atuado, parametro (se necessário)
async function registerInLog(acao, at_id, au_id, param) {


  const d = Math.floor(Date.now()/1e3);
  switch (acao) {
    case definitions.REGISTER: {
      const q = `INSERT INTO logs(acao, at_id, data) VALUES(${definitions.REGISTER}, ${at_id}, ${d});`;
      await commitQuery(q, 'LOG_REGISTER_QUERY_ERROR_');
      break;
      /*
      sendQuery(q1, false).then((resp) => { //QUERY 1 START

      if (resp['s'] == false) { 
      console.log('LOG_ERROR_REGISTER_`q1`: ', resp['resp']);
      sendQuery(cancel, false);
      } else {
        sendQuery(q, false).then((resp2) => { //QUERY 2 START

        if (resp2['s'] == false) {
        console.log('LOG_ERROR_REGISTER_`q`: ', resp2['resp']);
        sendQuery(cancel, false);
        } else {
          sendQuery(q2, false).then((resp3) => { //QUERY 3 START

          if (resp3['s'] == false) {
          console.log('LOG_ERROR_REGISTER_`q2`: ', resp3['resp']);
          sendQuery(cancel, false);
          } else {

          }}).catch((e) => { //QUERY 3 END
          console.log('FUNCTION_LOG_ERROR_REGISTER_`q2`: ', e);
          sendQuery(cancel, false);

        });
        }}).catch((e) => { //QUERY 2 END
        console.log('FUNCTION_LOG_ERROR_REGISTER_`q`: ', e);
        sendQuery(cancel, false);

      });
      }}).catch((e) => { //QUERY 1 END
        console.log('FUNCTION_LOG_ERROR_REGISTER_`q1`: ', e);
        sendQuery(cancel, false);

      });*/
    }
    case definitions.ASK: {
      const q = `INSERT INTO logs(acao, at_id, au_id, data) VALUES(${definitions.ASK}, ${at_id}, ${au_id}, ${d});`;
      await commitQuery(q, 'LOG_REGISTER_QUERY_ERROR_');
      break;
      
    }
    case definitions.PROMOTE: {
      const q = `INSERT INTO logs(acao, at_id, data) VALUES(${definitions.PROMOTE}, ${at_id}, ${d});`;
      await commitQuery(q, 'LOG_REGISTER_QUERY_ERROR_');
      break;
    }
    case definitions.REPLY: {
      const q = `INSERT INTO logs(acao, at_id, au_id, data) VALUES(${definitions.REPLY}, ${at_id}, ${au_id}, ${d});`;
      await commitQuery(q, 'LOG_REGISTER_QUERY_ERROR_');
      break;
    }
    case definitions.REMOVE: {
      const q = `INSERT INTO logs(acao, at_id, au_id, param, data) VALUES(${definitions.REMOVE}, ${at_id}, ${au_id}, '${param}', ${d});`;
      await commitQuery(q, 'LOG_REGISTER_QUERY_ERROR_');
      break;
    }
  }
}

async function logar(nome, senha, setUsuarioLogado, setTipoUsuario, setLogado, mudarTela, setUsuarioId) {
  mudarTela("carregando");
  const q = `SELECT * FROM usuarios WHERE (nome = '${nome}') and (senha = '${senha}')`;
  await sendQuery(q, true).then((val) => {
    if (val['s'] == true && val['resp']) {
      let sel = val['resp'][val['resp'].length-1]; //porque vem com o cabecalho explicando tudo...

      console.log('usuário selecionado: ', sel);
      console.log('usuario id: ', sel[0]);

      setUsuarioLogado(sel[1]);
      setTipoUsuario(sel[3]==1);
      setLogado(true);
      setUsuarioId(sel[0]);

      getItems();
      getBorrows(sel[0]);

      mudarTela((sel[3]==1) && "homeAdmin" || "homeUsuario");
      return;
    } else {
      mudarTela("login");
      return;
    }
  }).catch((e) => {
    //console.log('erro_logando: ',e);
    alert("Erro",('Erro na rede '.concat(String(e))));
    mudarTela("login");
    return;
  });
  /*try {
    console.log(end);
    console.log('received call')
      const q = `SELECT * FROM usuarios WHERE (nome = '${nome}') and (senha = '${senha}')`;
      console.log(q);

      let r = await fetch(end, {
      method: 'POST',
      body: JSON.stringify({
        query:q,
        expectResponse:true,
      }),
    })
    
    let t = await r.text();
    let resp = JSON.parse(t);

    let s = resp['success'];
    let ls = resp['response'];
    if (s == true) {
      if (Array.isArray(ls) == false) {
        return;
      }
      let sel = ls[ls.length-1];
      for (let i=0;i<ls.length;i++) {
        console.log(ls[i]);
      }

      console.log('usuario id: ', sel[0]);

      setUsuarioLogado(sel[1]);
      setTipoUsuario(sel[3]==1);
      setLogado(true);
      mudarTela((sel[3]==1) && "homeAdmin" || "homeUsuario");
      setUsuarioId(sel[0]);

      getItems();
      getBorrows(sel[0]);
    }
    } catch (e) {
      console.log('login error: ', e);
      mudarTela("login");
    }*/
};

//excluidoId, exclusorId, excluidoNome
async function apagarUser(eId, xId, eNm) {
  console.log('tchau usuario id', eId);

  const q1 = "BEGIN TRANSACTION;";
  const q = `DELETE FROM usuarios WHERE id=${eId};`;
  const q2 = "COMMIT;";

  const cancel="ROLLBACK;";

sendQuery(q1, false).then((resp) => { //QUERY 1 START

if (resp['s'] == false) { 
console.log('ERROR_REQUESTING_DELETION_`q1`: ', resp['resp']);
sendQuery(cancel, false);
} else {
  sendQuery(q, false).then((resp2) => { //QUERY 2 START

  if (resp2['s'] == false) {
  console.log('ERROR_REQUESTING_DELETION_`q`: ', resp2['resp']);
  sendQuery(cancel, false);
  } else {
    sendQuery(q2, false).then((resp3) => { //QUERY 3 START

    if (resp3['s'] == false) {
    console.log('ERROR_REQUESTING_DELETION_`q2`: ', resp3['resp']);
    sendQuery(cancel, false);
    } else {
      registerInLog(definitions.REMOVE, xId, eId, eNm) //LOG
    }}).catch((e) => { //QUERY 3 END
    console.log('FUNCTION_ERROR_REQUESTING_DELETION_`q2`: ', e);
    sendQuery(cancel, false);

  });
  }}).catch((e) => { //QUERY 2 END
  console.log('FUNCTION_ERROR_REQUESTING_DELETION_`q`: ', e);
  sendQuery(cancel, false);

});
}}).catch((e) => { //QUERY 1 END
  console.log('FUNCTION_ERROR_REQUESTING_DELETION_`q1`: ', e);
  sendQuery(cancel, false);

});
}

async function getToken() {
  const q = 'SELECT pass FROM token;';
  sendQuery(q, true).then((ls) => {
    if (ls['s']==true) {
      console.log('token resp: ', ls['resp']);
      let r = ls['resp'][ls['resp'].length-1];
      console.log('admin token: ', r);
      token=btoa(r);
    }
  })
}

async function getItems() {
  const q1="SELECT * FROM itens;";
  const q2="SELECT COUNT(*) FROM itens;";

  /*let r = await fetch(end, {
    method: 'POST',
    body: JSON.stringify({
      query:q1,
      expectResponse:true,
    }),
  });

  let t = await r.text();
  let resp = JSON.parse(t);

  let s = resp['success'];
  let ls = resp['response'];
  if (s == true) {
    if (Array.isArray(ls) == false) {
      return;
    }
    for (let i=0;i<ls.length;i++) {
      console.log(ls[i]);
    }

    if (typeof(ls[0][2]) == 'string') {
        ls.splice(0,1)
    }*/
    //var resp;
    sendQuery(q1, true).then((val) => {
      console.log('value: ', val)
      if (val['s']==true) {
        let r = val['resp'];//itens=val[0];
        if (typeof(r[0][2]) == 'string') {
          r.splice(0,1)
        }
        itens=r;
      }
      //resp=val;
      //console.log('value assigned: ', val);
    });
    /*//{console.log('the value:', val);resp['resp']=val['resp'];resp['s']=val['s']});
    console.log('the answer was: ', resp);
    itens=resp['resp'];
    //itens=resp;//resp['response'];//ls;*/
};

async function getBorrows(usuarioId) {
  const q=`SELECT * FROM emprestimo WHERE u_id=${usuarioId};`;
  //const q2="SELECT COUNT(*) FROM itens;";

  sendQuery(q, true).then((resp) => {
    if (resp['s']==true) {
      let ls = resp['resp'];
       if (Array.isArray(ls) == false) {
        return;
      }
      for (let i=0;i<ls.length;i++) {
        //console.log(ls[i]);
      }

      if (typeof(ls[0][2]) == 'string') {
          ls.splice(0,1)
      }


      emprestimos=ls;
    }
  })

  /*
  let r = await fetch(end, {
    method: 'POST',
    body: JSON.stringify({
      query:q,
      expectResponse:true,
    }),
  });

  let t = await r.text();
  let resp = JSON.parse(t);

  let s = resp['success'];
  let ls = resp['response'];
  if (s == true) {
    if (Array.isArray(ls) == false) {
      return;
    }
    for (let i=0;i<ls.length;i++) {
      console.log(ls[i]);
    }

    if (typeof(ls[0][2]) == 'string') {
        ls.splice(0,1)
    }


    emprestimos=ls;
  }
  */
};

async function requestBorrow(mudarTela, produto, quantidade, usuarioId) {
  const d = Math.floor(Date.now()/1e3);
  const q1 = "BEGIN TRANSACTION;";
  const q=`INSERT INTO emprestimo(u_id, i_id, data, qtd) VALUES(${usuarioId}, ${produto}, ${d}, ${quantidade}) RETURNING id;`;
  const q2 = "COMMIT;";

  const cancel="ROLLBACK;";

  let b_id=null;

sendQuery(q1, false).then((resp) => { //QUERY 1 START

if (resp['s'] == false) { 
  alert('Erro', 'Erro na rede, tente novamente.');
console.log('ERROR_REQUESTING_BORROW_`q1`: ', resp['resp']);
sendQuery(cancel, false);
} else {
  sendQuery(q, true).then((resp2) => { //QUERY 2 START

  if (resp2['s'] == false) {
    alert('Erro', 'Erro na rede, tente novamente.');
  console.log('ERROR_REQUESTING_BORROW_`q`: ', resp2['resp']);
  sendQuery(cancel, false);
  } else {
    b_id = resp2['resp'][resp2['resp'].length-1];
    sendQuery(q2, false).then((resp3) => { //QUERY 3 START

    if (resp3['s'] == false) {
      alert('Erro', 'Erro na rede, tente novamente.');
    console.log('ERROR_REQUESTING_BORROW_`q2`: ', resp3['resp']);
    sendQuery(cancel, false);
    } else {
      alert('Sucesso', 'Chamado aberto com sucesso!');
      registerInLog(definitions.ASK, usuarioId, b_id, null); //LOG
      return;
    }}).catch((e) => { //QUERY 3 END
      alert('Erro', 'Erro na rede, tente novamente.');
    console.log('FUNCTION_ERROR_REQUESTING_BORROW_`q2`: ', e);
    sendQuery(cancel, false);

  });
  }}).catch((e) => { //QUERY 2 END
    alert('Erro', 'Erro na rede, tente novamente.');
  console.log('FUNCTION_ERROR_REQUESTING_BORROW_`q`: ', e);
  sendQuery(cancel, false);

});
}}).catch((e) => { //QUERY 1 END
  alert('Erro', 'Erro na rede, tente novamente.');
  console.log('FUNCTION_ERROR_REQUESTING_BORROW_`q1`: ', e);
  sendQuery(cancel, false);

});

  /*sendQuery(q1,false).then(
    sendQuery(q2, false).then(
      sendQuery(q3, false).catch((e) => {
        console.log("ERROR_REQUESTING_BORROW_`q3`: ", e);
        sendQuery(cancel,false);
      })
    ).catch((e) => {
        console.log("ERROR_REQUESTING_BORROW_`q2`: ", e);
        sendQuery(cancel,false);
      })
  ).catch((e) => {
        console.log("ERROR_REQUESTING_BORROW_`q1`: ", e);
        sendQuery(cancel,false);
      })*/


  /*const clr = "ROLLBACK;"
  let rclr = await fetch(end, {
    method: 'POST',
    body: JSON.stringify({
      query:clr,
      expectResponse:false,
    }),
  });
*/

  //mudarTela("carregando");
  /*const d = Math.floor(Date.now()/1e3);
  const q1 = "BEGIN TRANSACTION;";
  const q=`INSERT INTO emprestimo(u_id, i_id, data, qtd) VALUES(${usuarioId}, ${produto}, ${d}, ${quantidade});`;
  const q2 = "COMMIT;";
 try {
  let r1 = await fetch(end, {
    method: 'POST',
    body: JSON.stringify({
      query:q1,
      expectResponse:false,
    }),
  });
  let t1 = await r1.text();
  let resp1 = JSON.parse(t1);

  let s1 = resp1['success'];
  if (s1) {
    let r = await fetch(end, {
    method: 'POST',
    body: JSON.stringify({
      query:q,
      expectResponse:true,
    }),
  });
  let t = await r.text();
  let resp = JSON.parse(t);

  let s = resp['success'];
  let ls = resp['response'];

  if (s) {
    let r2 = await fetch(end, {
    method: 'POST',
    body: JSON.stringify({
      query:q2,
      expectResponse:false,
    }),
  });
  let t2 = await r2.text();
  let resp2 = JSON.parse(t2);

  let s2 = resp2['success'];
  if (s2) { return s2; };
  }
  }
  } catch (e) {
    console.log('Error requesting borrow: ', e);
  }
  console.log(q);
  */
}

async function tornarAdmin(userId, tokenInput, mudarTela) {
  let r = atob(token);
  if (r==tokenInput) {
    const q1 = "BEGIN TRANSACTION;";
    const q =`UPDATE usuarios SET admin=1 WHERE id=${userId}`;
    const q2 = "COMMIT;";

    const cancel = 'ROLLBACK;';
    let s = false;
    sendQuery(q1, false).then((resp) => { //QUERY 1 START

if (resp['s'] == false) { 
  alert('Erro','Erro na rede, tente novamente.');
console.log('ERROR_REQUESTING_BORROW_`q1`: ', resp['resp']);
sendQuery(cancel, false);
} else {
  sendQuery(q, false).then((resp2) => { //QUERY 2 START

  if (resp2['s'] == false) {
    alert('Erro','Erro na rede, tente novamente.');
  console.log('ERROR_REQUESTING_BORROW_`q`: ', resp2['resp']);
  sendQuery(cancel, false);
  } else {
    sendQuery(q2, false).then((resp3) => { //QUERY 3 START

    if (resp3['s'] == false) {
      alert('Erro','Erro na rede, tente novamente.');
    console.log('ERROR_REQUESTING_BORROW_`q2`: ', resp3['resp']);
    sendQuery(cancel, false);
    } else {
      alert('Sucesso','Usuário transformado em administrador com sucesso!');
      s=true;
      registerInLog(definitions.PROMOTE, userId, null, null).then((val2) => {
        mudarTela("homeUsuario");
      }
      ); //LOG
    }}).catch((e) => { //QUERY 3 END
    console.log('FUNCTION_ERROR_REQUESTING_BORROW_`q2`: ', e);
    sendQuery(cancel, false);

  });
  }}).catch((e) => { //QUERY 2 END
    alert('Erro','Erro na rede, tente novamente.');
  console.log('FUNCTION_ERROR_REQUESTING_BORROW_`q`: ', e);
  sendQuery(cancel, false);

});
}}).catch((e) => { //QUERY 1 END
  alert('Erro','Erro na rede, tente novamente.');
  console.log('FUNCTION_ERROR_REQUESTING_BORROW_`q1`: ', e);
  sendQuery(cancel, false);

});

return;
  } else {
    alert('Erro','Por favor insira o token corretamente.');
  }
  mudarTela("homeUsuario");

}

async function cadastrarUser(mudarTela, usuario, senha) {
  const q1 = "BEGIN TRANSACTION;";
  const q=`INSERT INTO usuarios(nome, senha, admin) VALUES('${usuario}', '${senha}', 0) RETURNING id;`;
  const q2 = "COMMIT;";

  console.log(q);

  const check = `SELECT COUNT(*) FROM usuarios WHERE nome='${usuario}'`;
  const cancel="ROLLBACK;";
  
  let u_id;

  sendQuery(check, true).then((val) => {
    console.log('register output: ', val);
  if (val['s']==true && (Number.parseInt(val['resp'][val['resp'].length-1])==0 )) {
    let v = val['resp'][val['resp'].length-1];
    console.log(v);
    if (v==0) {
      
        console.log('reg_0');
      sendQuery(q1, false).then((resp) => { //QUERY 1 START
        console.log('reg_q1: ', resp);
      if (resp['s'] == false) { 
      alert("Erro", `Ocorreu um erro na rede, tente novamente.`);
      console.log('ERROR_REQUESTING_BORROW_`q1`: ', resp['resp']);
      } else {
        console.log('reg_a');
        sendQuery(q, true).then((resp2) => { //QUERY 2 START
    console.log('register output2: ', resp2);

        if (resp2['s'] == false) {
        alert("Erro", `Ocorreu um erro na rede, tente novamente.`);
        console.log('ERROR_REQUESTING_BORROW_`q`: ', resp2['resp']);
        } else {
        console.log('reg_b');
          u_id = resp2['resp'][resp2['resp'].length-1];
          console.log('new user id: ', u_id);
          sendQuery(q2, false).then((resp3) => { //QUERY 3 START

          if (resp3['s'] == false) {
          alert("Erro", `Ocorreu um erro na rede, tente novamente.`);
          console.log('ERROR_REQUESTING_BORROW_`q2`: ', resp3['resp']);
          } else {
            
        console.log('reg_c');
            alert("Sucesso", `Cadastro realizado! Usuário criado com sucesso.`);
            registerInLog(definitions.REGISTER, u_id, null, null); //LOG
            return;
          }}).catch((e) => { //QUERY 3 END
          console.log('FUNCTION_ERROR_REQUESTING_BORROW_`q2`: ', e);

        });
        }}).catch((e) => { //QUERY 2 END
        alert("Erro", `Ocorreu um erro na rede, tente novamente.`);
        console.log('FUNCTION_ERROR_REQUESTING_BORROW_`q`: ', e);

      });
      }}).catch((e) => { //QUERY 1 END
        alert("Erro", `Ocorreu um erro na rede, tente novamente.`);
        console.log('FUNCTION_ERROR_REQUESTING_BORROW_`q1`: ', e);

      }); 
    } else {
      alert("Erro", `Usuário já existe.`);
      console.log('ERRO CRIANDO USUÁRIO ',usuario, ' JÁ EXISTE!');
    }
  }
})


mudarTela("login");
}

async function contarStats() {
  const q1 = "SELECT COUNT(*) FROM usuarios;"
  const q2 = "SELECT COUNT(*) FROM usuarios WHERE admin=1;"
  const q3 = "SELECT COUNT(*) FROM emprestimo WHERE aprovado=0;"
  const q4 = "SELECT id, nome FROM usuarios;"
  const q5 = "SELECT * FROM emprestimo;"
  const q6 = "SELECT * FROM logs;"

  //o ID segue a ordem que os usuários foram criados
  //se estiver no banco de dados o usuário 0,1,2,3,4 aparecerá nesta ordem
  //se o usuário 3 for excluido então na listagem só aparecerá
  //0 fulano0, 1 fulano1, 2 fulano2, 4 fulano4

  await sendQuery(q1, true).then((ls) => {
    if (ls['s'] == true) {
      let r = ls['resp'][ls['resp'].length-1];
      stats['u']=r; //QTD uSUÁRIOS
      console.log('quantidade de usuários(u): ', r);
    }
  }).catch((e) => {
    console.log('ERRO_CONTAGEM_USUÁRIOS: ',e);
    stats['u']=0;
  });

  await sendQuery(q2, true).then((ls) => {
    if (ls['s'] == true) {
      let r = ls['resp'][ls['resp'].length-1];
      stats['a']=r; //QTD aDMINS
      console.log('quantidade de administradores(a): ', r);
    }
  }).catch((e) => {
    console.log('ERRO_CONTAGEM_ADMINISTRADORES: ',e);
    stats['a']=0;
  });

  await sendQuery(q3, true).then((ls) => {
    if (ls['s'] == true) {
      let r = ls['resp'][ls['resp'].length-1];
      stats['n']=r; //QTD PEDIDOS nAO RESPONDIDOS
      console.log('quantidade de pedidos não respondidos(n): ', r);
    }
  }).catch((e) => {
    console.log('ERRO_CONTAGEM_PEDIDOS_NÃO_RESPONDIDOS: ',e);
    stats['n']=0;
  });

  await sendQuery(q4, true).then((ls) => {
    if (ls['s'] == true) {
      let r = ls['resp']
      r.splice(0,1);
      let rf = r.map((usi, usind) => ( [usi[1],usi[0]] )); //agora só vai aparecer [nome, id] //[tabela_do_usuarios, indice]
      stats['us']=rf; //uSUÁRIOs
      console.log('usuários: ', r);
    }
  }).catch((e) => {
    console.log('ERRO_LISTAGEM_USUARIOS: ',e);
    stats['us']=[];
  });

  await sendQuery(q5, true).then((ls) => {
    if (ls['s'] == true) {
      let r = ls['resp']
      r.splice(0,1);
      stats['bs']=r; //pEDIDOs
      console.log('pedidos :', r);
      console.log('[bs]: ', stats['bs']);
    }
  }).catch((e) => {
    console.log('ERRO_LISTAGEM_PEDIDOS: ',e);
    stats['bs']=[];
  });

  await sendQuery(q6, true).then((ls) => {
    if (ls['s'] == true) {
      let r = ls['resp']
      r.splice(0,1);
      stats['ls']=r; //pEDIDOs
      console.log('logs :', r);
      console.log('[ls]: ', stats['ls']);
    }
  }).catch((e) => {
    console.log('ERRO_LISTAGEM_PEDIDOS: ',e);
    stats['ls']=[];
  });
}

async function contarStats_old() {
  const q1 = "SELECT COUNT(*) FROM usuarios;"
  const q2 = "SELECT COUNT(*) FROM usuarios WHERE admin=1;"
  const q3 = "SELECT COUNT(*) FROM emprestimo WHERE aprovado=0;"
  const q4 = "SELECT nome FROM usuarios;"
  const q5 = "SELECT * FROM emprestimo;"

  try {
      let r1 = await fetch(end, {
      method: 'POST',
      body: JSON.stringify({
        query:q1,
        expectResponse:true,
      }),
    });
      let t1 = await r1.text();
      let resp1 = JSON.parse(t1);

      let s1 = resp1['success'];
      let ls1 = resp1['response'];

      if (s1) {
        let r = ls1[ls1.length-1];
        stats['u']=r; //uSUÁRIOS
        console.log('u', r);
      }

    let r2 = await fetch(end, {
      method: 'POST',
      body: JSON.stringify({
        query:q2,
        expectResponse:true,
      }),
    });
    let t2 = await r2.text();
    let resp2 = JSON.parse(t2);

    let s2 = resp2['success'];
    let ls2 = resp2['response'];

    if (s2) {
      let r = ls2[ls2.length-1];
      stats['a']=r; //aDMINISTRADORES
      console.log('a',r);
    }

    let r3 = await fetch(end, {
      method: 'POST',
      body: JSON.stringify({
        query:q3,
        expectResponse:true,
      }),
    });
    let t3 = await r3.text();
    let resp3 = JSON.parse(t3);

    let s3 = resp3['success'];
    let ls3 = resp3['response'];

    if (s3) {
      let r = ls3[ls3.length-1];
      stats['n']=r; //PEDIDOS nÃO RESPONDIDOS
      console.log('n',r);
    }

    let r4 = await fetch(end, {
      method: 'POST',
      body: JSON.stringify({
        query:q4,
        expectResponse:true,
      }),
    });
      let t4 = await r4.text();
      let resp4 = JSON.parse(t4);

      let s4 = resp4['success'];
      let ls4 = resp4['response'];

      if (s4) {
        let r = ls4;
        r.splice(0,1);
        let rf = r.map((usi, usind) => ([usi,usind]));
        stats['us']=rf; //uSUÁRIOs
        console.log('us', rf);
      }

    let r5 = await fetch(end, {
      method: 'POST',
      body: JSON.stringify({
        query:q5,
        expectResponse:true,
      }),
    });
      let t5 = await r5.text();
      let resp5 = JSON.parse(t5);

      let s5 = resp5['success'];
      let ls5 = resp5['response'];

      if (s5) {
        let r = ls5;
        r.splice(0,1);
        stats['bs']=r; //bORROWs
        console.log('bs', r);
      }

  } catch (e) {
    console.log('Error counting: ', e);
  }
  console.log('stats... ', stats);
};

async function atualizarListaBorrows(borrowStatus, setCurrentBrwStatus, usuarioId) {
  const q1 = "BEGIN TRANSACTION;";
  //const q=`INSERT INTO emprestimo(u_id, i_id, data, qtd) VALUES(${usuarioId}, ${produto}, ${d}, ${quantidade});`;
  const q2 = "COMMIT;";
  
  let vs = [];
  for (let i=0;i<borrowStatus.length;i++) {
    if (borrowStatus[i][5]==true) {
      vs.push(true);
    }
  }

  await sendQuery(q1, false).then(() => {
  borrowStatus.reduce((_, vals) => {
    if (vals[5]==true) {
        const q = `UPDATE emprestimo SET aprovado=${vals[0]}, devolveu=${vals[1]} WHERE id=${vals[4]}`;
        sendQuery(q, false).then((val) => {
          registerInLog(definitions.REPLY, usuarioId,vals[4], null);
          vs.splice(0,1);
        });
    }
  }, 0);
  }).then(() => {
    sendQuery(q2, false);
  });
  //await sendQuery(q2, false);
  setCurrentBrwStatus(borrowStatus);
  contarStats();
}

/*async function updateList() {
  let r = await fetch(end, {
    method: 'POST',
    body: JSON.stringify({
      query:'SELECT * FROM itens;',
      expectResponse:true,
    }),
  })
  let t = await r.text();
  //console.log(t);
  let resp = JSON.parse(t);
  let ls = resp['response'];
  if (resp['success']==true) {
    //console.log('sucesso!');
    for (let i=0;i<ls.length;i++) {
      console.log(ls[i]);
    }
    console.log('set lista from',lista);
    lista= ls;
    console.log('to',lista)
    //setListaAtual(ls);

    //remover explicacao dos valores (opcional, comente se quiser)
    if (typeof(lista[0][2]) == 'string') {
        lista.splice(0,1)
    }
  }
};*/

async function refresh() {
  const q = 'ROLLBACK;';
  sendQuery(q, false);
}

export {logar, getItems, requestBorrow, getBorrows, contarStats, atualizarListaBorrows, apagarUser, getToken, cadastrarUser, tornarAdmin , refresh, itens, emprestimos, stats, token};
