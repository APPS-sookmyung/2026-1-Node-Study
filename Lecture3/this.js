console.log(this); //global 변수?

function a() {
    console.log(this==global);
}
a();