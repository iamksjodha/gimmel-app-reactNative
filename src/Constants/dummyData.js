export const loginData = {
  email: {
    value: '',
    error: '',
    focus: null,
  },
  password: {
    value: '',
    error: '',
    focus: null,
  },
};

export const editDatainfo = (profileInfo) => {
  return ({
    phoneNumber: {
        value: profileInfo?.phone?.toString() || "",
        error: '',
        focus: null,
    },
    schoolName: {
        value: profileInfo?.school || "",
        error: '',
        focus: null,
    },
    age: {
        value: '',
        error: '',
        focus: null,
    },
});
}
export const signUpData = {
  firstName: {
    value: '',
    error: '',
    focus: null,
  },
  lastName: {
    value: '',
    error: '',
    focus: null,
  },
  email: {
    value: '',
    error: '',
    focus: null,
  },
  password: {
    value: '',
    error: '',
    focus: null,
  },
  confirmPassword: {
    value: '',
    error: '',
    focus: null,
  },
 
};

export const forgotEmail = {
  email: {
    value: '',
    error: '',
    focus: null,
  },
};
export const forgotPasswordData = {
  newPassword: {
    value: '',
    error: '',
    focus: null,
  },
  RepeatNewPassword: {
    value: '',
    error: '',
    focus: null,
  },

};

export const editData = {
  phoneNumber: {
    value: '',
    error: '',
    focus: null,
  },
  schoolName: {
    value: '',
    error: '',
    focus: null,
  },
  age: {
    value: '',
    error: '',
    focus: null,
  },
};
