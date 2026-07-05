"use strict";

const getElement = selector => document.querySelector(selector);

const clearErrors = () => {
    getElement("#name_error").textContent = "";
    getElement("#email_error").textContent = "";
    getElement("#phone_error").textContent = "";
    getElement("#zip_error").textContent = "";
    getElement("#dob_error").textContent = "";
};

const validateForm = () => {

    clearErrors();

    let valid = true;

    const name = getElement("#name").value.trim();
    const email = getElement("#email").value.trim();
    const phone = getElement("#phone").value.trim();
    const zip = getElement("#zip").value.trim();
    const dob = getElement("#dob").value;

    if (name === "") {
        getElement("#name_error").textContent = "Name is required.";
        valid = false;
    }

    if (email === "" && phone === "") {
        getElement("#email_error").textContent = "Enter an email or phone.";
        getElement("#phone_error").textContent = "Enter an email or phone.";
        valid = false;
    }

    if (email !== "") {
        const emailPattern = /^[\\w-.]+@([\\w-]+\\.)+[\\w-]{2,4}$/;

        if (!emailPattern.test(email)) {
            getElement("#email_error").textContent =
                "Invalid email address.";
            valid = false;
        }
    }

    if (phone !== "") {

        const phonePattern = /^\\d{3}-\\d{3}-\\d{4}$/;

        if (!phonePattern.test(phone)) {
            getElement("#phone_error").textContent =
                "Use nnn-nnn-nnnn.";
            valid = false;
        }
    }

    if (!/^\\d{5}$/.test(zip)) {
        getElement("#zip_error").textContent =
            "ZIP must be 5 digits.";
        valid = false;
    }

    if (dob === "") {

        getElement("#dob_error").textContent =
            "Date of birth is required.";
        valid = false;

    } else {

        const dobDate = new Date(dob + "T00:00:00");

        dobDate.setHours(0,0,0,0);

        const today = new Date();
        today.setHours(0,0,0,0);

        if (dobDate >= today) {
            getElement("#dob_error").textContent =
                "Date must be in the past.";
            valid = false;
        }
    }

    if (valid) {
        location.href = "confirm.html";
    }
};

window.onload = () => {

    getElement("#save").addEventListener("click", validateForm);

    getElement("#reset").addEventListener("click", clearErrors);

};