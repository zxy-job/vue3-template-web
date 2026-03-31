export function isValidChineseIDLastChar(idNumber: any) {
  if (!idNumber || idNumber.length !== 18) {
    return false;
  }

  const factor = [7, 9, 10, 5, 8, 4, 2, 1, 6, 3, 7, 9, 10, 5, 8, 4, 2];
  const checkCode = ['1', '0', 'X', '9', '8', '7', '6', '5', '4', '3', '2'];

  let sum = 0;
  for (let i = 0; i < 17; i++) {
    sum += parseInt(idNumber[i], 10) * factor[i];
  }

  const index = sum % 11;
  return checkCode[index] === idNumber[17].toUpperCase();
}
export function isValidPhone(Number: any) {
  if (Number && Number.length == 11) {
    const regExp = /^1[3|4|5|6|7|8|9][0-9]{9}$/;
    return regExp.test(Number);
  } else if (Number && Number.length == 8) {
    const regExp = /^\d{8}$/
    return regExp.test(Number);
  } else {
    return false;
  }
}
export function isPassWord(Number: any) {
  //8位以上，包含大小写字母、数字和特殊字符
  const regExp = /^(?=.*\d)(?=.*[a-z])(?=.*[A-Z])(?=.*[!@#$%^&*()_+{}\[\]:";'<>?,./~`\\|\-=])[0-9a-zA-Z!@#$%^&*()_+{}\[\]:";'<>?,./~`\\|\-=]{8,}$/;
  return regExp.test(Number);

}
