const authentification = {
  initadmin() {
    let adminTable = [];
    let admin = localStorage.getItem("admin");
    if (!admin) {
      localStorage.setItem("admin", JSON.stringify([]));
    } else {
      adminTable = JSON.parse(admin);
    }
    return adminTable;
  },

  signIn() {
    //gestion des erreurs dans le le formulaire connexion

    const sigInForm = document.querySelector(".form_auth");
    if (sigInForm) {
      const emailField = sigInForm.querySelector("input[name='email']");
      const pwdField = sigInForm.querySelector("input[name='pwd']");
      const roleField = sigInForm.querySelector("select[name='user_type']");
      const error_message = sigInForm.querySelectorAll(
        ".sign_in_error_message"
      );

      sigInForm.addEventListener("submit", (e) => {
        e.preventDefault();

        console.log(roleField.value);

        if (emailField.value == "") {
          error_message[1].textContent =
            "Champ obligatoire veuillez entrer l'E-mail";
        } else {
          error_message[1].textContent = "";
        }

        if (pwdField.value == "") {
          error_message[2].textContent =
            "Champ obligatoire veuillez entrer le mot de passe";
        } else {
          error_message[2].textContent = "";
        }

        if (roleField.value == "") {
          error_message[0].textContent =
            "Champ obligatoire veuillez choisir un rôle";
        } else {
          if (roleField.value == "admin") {
            error_message[0].textContent =
              "";
            let adminTable = [];
            let admin = localStorage.getItem("admin");
            if (admin) {
              adminTable = JSON.parse(admin);
            }

            let userExited = adminTable.filter(
              (usr) => usr.email == emailField.value
            )[0];

            if (userExited && userExited.password == pwdField.value) {
              error_message[1].textContent = "";
              window.location.href =
                "http://127.0.0.1:5500/pomme_city/dashboard.html";
            } else {
              error_message[2].textContent = "E-mail ou mot de passe incorrect";
            }
          }
        }
      });
      //Afficher ou cacher mot de passe dans index

      const click_sign_in_password = sigInForm.querySelector(
        ".click_sign_in_password"
      );
      if (click_sign_in_password) {
        const click_sign_in_password_hide = sigInForm.querySelector(
          "#click_sign_in_password_hide"
        );
        const click_sign_in_password_open = sigInForm.querySelector(
          "#click_sign_in_password_open"
        );
        const pwdField = sigInForm.querySelector("input[name='pwd']");

        click_sign_in_password.addEventListener("click", function () {
          if (pwdField.type == "password") {
            pwdField.type = "text";
            click_sign_in_password_hide.style.display = "none";
            click_sign_in_password_open.style.display = "block";
          } else {
            pwdField.type = "password";
            click_sign_in_password_hide.style.display = "block";
            click_sign_in_password_open.style.display = "none";
          }
        });
      }
    }
  },

  signUp() {
    const signUpForm = document.querySelector(".form_register");

    if (signUpForm) {
      const error_message = signUpForm.querySelectorAll(
        ".sign_up_error_message"
      );

      signUpForm.addEventListener("submit", (e) => {
        e.preventDefault();

        form_validate = true;

        // gestion des erreurs dans le champ prénoms

        const nameField = signUpForm.querySelector("input[name='name']");

        if (nameField.value == "") {
          error_message[0].textContent =
            "Champ obligatoire, Veuillez saisir votre nom et prénoms";
          form_validate = false;
        } else {
          const letters_only = /^[a-zA-Zà-ÿ\s]+$/;
          if (letters_only.test(nameField.value)) {
            error_message[0].textContent = "";
          } else {
            error_message[0].textContent =
              "ce champ ne peut contenir autres caractères que des lettres";
            form_validate = false;
          }
        }

        // gestion des erreurs dans le champ Téléphone

        const telField = signUpForm.querySelector("input[name='tel']");

        if (telField.value == "") {
          error_message[1].textContent =
            "Champ obligatoire, Veuillez saisir votre numéro de téléphone";
          form_validate = false;
        } else {
          const number_only = /^[0-9]+$/;
          if (
            !number_only.test(telField.value) ||
            telField.value.length < 10 ||
            telField.value.length > 10
          ) {
            error_message[1].textContent =
              "ce champ ne peut contenir obligatoirement 10 chiffres";
            form_validate = false;
          } else {
            error_message[1].textContent = "";
          }
        }

        // gestion des erreurs dans le champ emailField

        const emailField = signUpForm.querySelector("input[name='email']");

        if (emailField.value == "") {
          error_message[2].textContent =
            "Champ obligatoire, Veuillez saisir votre E-mail";
          form_validate = false;
        } else {
          const type_emailField = /^[a-zA-Z0-9]+@[a-z]+\.+[a-z]+$/;

          if (type_emailField.test(emailField.value)) {
            let adminTable = [];
            let admin = localStorage.getItem("admin");
            if (admin) {
              adminTable = JSON.parse(admin);
            }
            console.log(adminTable);
            let existed_user = adminTable.filter(
              (usr) => usr.email == emailField.value
            )[0];
            if (existed_user) {
              error_message[2].textContent =
                "Désolé ce email est déjà utilisé. essayer avec un autre";
              form_validate = false;
            } else {
              error_message[2].textContent = "";
            }
          } else {
            error_message[2].textContent =
              "Veuillez entrer un E-mail valide(nom_utilisateur@domaine.extension).";
            form_validate = false;
          }
        }

        //gestion des erreurs dans le champs pwdField

        const pwdField = signUpForm.querySelector("input[name='pwd']");

        if (pwdField.value == "") {
          error_message[3].textContent =
            "Champ obligatoire, Veuillez définir un mot de passe.";
          form_validate = false;
        } else {
          if (pwdField.value.length < 8) {
            error_message[3].textContent =
              "Le mot de passe doit comprendre au moins huit caractères";
            form_validate = false;
          } else {
            error_message[3].textContent = "";
          }
        }

        //gestion des erreurs dans le champs pwdConfirmField

        const pwdConfirmField = signUpForm.querySelector(
          "input[name='pwd_confirm']"
        );

        if (pwdConfirmField.value == "") {
          error_message[4].textContent =
            "Champ obligatoire, Veuillez confirmer le mot de passe.";
          form_validate = false;
        } else {
          if (pwdConfirmField.value != pwdField.value) {
            error_message[4].textContent = "Mot de passe non identique";
            form_validate = false;
          } else {
            error_message[4].textContent = "";
          }
        }

        if (form_validate) {
          const user = {
            nom: nameField.value,
            tel: telField.value,
            email: emailField.value,
            password: pwdField.value,
          };

          console.log(user);
          let adminTable = [];
          let admin = localStorage.getItem("admin");
          if (admin) {
            adminTable = JSON.parse(admin);
          }
          adminTable.push(user);
          console.log(adminTable);
          let newadminTable = JSON.stringify(adminTable);
          localStorage.setItem("admin", newadminTable);

          alert("Inscription réussie");
        }
      });
      //afficher ou cacher mot de passe sur la page inscription

      const click_password = signUpForm.querySelector(".click_password");
      if (click_password) {
        click_password.addEventListener("click", function () {
          const click_img_password_hide = signUpForm.querySelector(
            "#click_img_password_hide"
          );
          const click_img_password_open = signUpForm.querySelector(
            "#click_img_password_open"
          );
          const pwdField = signUpForm.querySelector("input[name='pwd']");

          if (pwdField.type == "password") {
            pwdField.type = "text";
            click_img_password_hide.style.display = "none";
            click_img_password_open.style.display = "block";
          } else {
            pwdField.type = "password";
            click_img_password_hide.style.display = "block";
            click_img_password_open.style.display = "none";
          }
        });
      }

      const click_password_confirm = signUpForm.querySelector(
        ".click_password_confirm"
      );
      if (click_password_confirm) {
        const click_img_password_confirm_hide = signUpForm.querySelector(
          "#click_img_password_confirm_hide"
        );
        axios
          .get("https://restcountries.com/v3.1/independent?status=true")
          .then((response) => {
            console.log(response.data);
          })
          .catch((error) => {
            console.log("Fetch error:", error);
          });
        const click_img_password_confirm_open = signUpForm.querySelector(
          "#click_img_password_confirm_open"
        );
        const pwdConfirmField = signUpForm.querySelector(
          "input[name='pwd_confirm']"
        );

        click_password_confirm.addEventListener("click", function () {
          if (pwdConfirmField.type == "password") {
            pwdConfirmField.type = "text";
            click_img_password_confirm_hide.style.display = "none";
            click_img_password_confirm_open.style.display = "block";
          } else {
            pwdConfirmField.type = "password";
            click_img_password_confirm_hide.style.display = "block";
            click_img_password_confirm_open.style.display = "none";
          }
        });
      }
    }
  },
};

authentification.initadmin();

authentification.signIn();

authentification.signUp();

/* fetch('https://restcountries.com/v3.1/independent?status=true')
  .then(response => {
    return response.json()
  }).then((data)=>{
    console.log(data)
  })
  .catch(error => {
    console.error('Fetch error:', error);
  }); */

/*axios.get("https://restcountries.com/v3.1/independent?status=true")
  .then(response => {
    console.log(response.data)
  }).catch(error=>{
    console.log("Fetch error:", error)
  })*/
