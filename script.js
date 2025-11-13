
let count = 0;
function increase()
{
    count++;
    document.getElementById("count").innerText = count;
}
function decrease()
{
    count--;
    document.getElementById("count").innerText = count;
}
function change_bg(){
  let r = Math.trunc(Math.random() *256);
  let g =  Math.trunc(Math.random() *256);
  let b = Math.trunc(Math.random() *256);

  let body_bg = document.querySelector('body');
  body_bg.style.cssText = `background-color: rgb(${r},${g},${b})`;


let h1_bg = document.querySelector('h6');
h8_bg.innerText =`rgb(${r},${g},${b})`;
}
function toggleSubscribe() {
            const button = document.getElementById('subscribeButton');
            if (button.textContent === 'Subscribe') {
                button.textContent = 'Unsubscribe';
                button.classList.add('unsubscribed');
            } else {
                button.textContent = 'Subscribe';
                button.classList.remove('unsubscribed');
            }
        }

        // Enable toggle on click
        document.getElementById('subscribeButton').addEventListener('click', toggleSubscribe);

        function darkModeButton() {
            document.body.style.backgroundColor = '#121212';
            document.body.style.color = 'white';
        }

