const html = document.querySelector(".emmet-syntax-html"),
    css = document.querySelector(".emmet-syntax-css"),
    js = document.querySelector(".emmet-syntax-js"),
    output = document.getElementById("out")

emmet.require('textarea').setup({
    pretty_break: true, 
    use_tab: true,
})

html.addEventListener('change', function (e) {
    change()
})

css.addEventListener('change', function (e) {
    change()
})

js.addEventListener('change', function(e) {
    jschange()
})

function jschange() {
    eval(js.value)
}

function change() {
    output.innerHTML = `<!DOCTYPE html><html lang="en"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1.0"></head><body>${html.value}<style>${css.value}</style></body></html>`
}