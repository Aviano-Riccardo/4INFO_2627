let user = prompt('Username: ', ['Your Username']);

(user || alert('Canceled'));
(user == null || user == 'Admin' || alert("I don't know you!"));
(user == 'Admin' && (psw = prompt('Password: ', ['Your password'])));

(psw || alert('Canceled'));
(psw == null || psw == 'Agnell1no' || alert("Wrong password"));
(psw == 'Agnell1no' && alert('welcome'));