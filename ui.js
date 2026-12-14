const main = document.querySelector('main')
const menu = document.querySelector('select')
function add(parent,tag,text='') {
  const node = document.createElement(tag)
  node.textContent = text
  parent.append(node)
  return node
}
function render() {
  const language = document.documentElement.lang = menu.value
  const i = Number(language === 'ka')
  const t = (en,ka) => [en,ka][i]
  const previous = [...main.querySelectorAll('input:checked')].map(n => n.id)
  main.replaceChildren()
  add(main,'strong',t('Synthetic demo · Separate from the book assessment',
    'სასწავლო დემო · წიგნის ქვიზი ცალკე ინსტრუმენტია'))
  add(main,'p',t('Think about the last 90 days. Answers stay on this page.',
    'გაიხსენეთ ბოლო 90 დღე. პასუხები მხოლოდ ამ გვერდზე რჩება.'))
  const form = add(main,'form')
  let number = 0
  for (const [,name,,...items] of questionnaire.areas) {
    add(form,'h2',name[i])
    for (const item of items) {
      const box = add(form,'fieldset')
      const prompt = add(box,'div',item[i])
      prompt.id = 'q'+number++
      box.setAttribute('aria-labelledby',prompt.id)
      questionnaire.scale.forEach((option,value) => {
        const label = add(box,'label')
        const id = prompt.id+'-'+value
        Object.assign(add(label,'input'),{type:'radio',name:prompt.id,id,value,required:true,checked:previous.includes(id)})
        label.append(option[i])
      })
    }
  }
  add(form,'button',t('View assessment','შედეგის ნახვა'))
  const output = add(main,'section')
  output.tabIndex = -1
  form.onchange = () => output.replaceChildren()
  form.onsubmit = event => {
    event.preventDefault()
    const report = assess(questionnaire,[...new FormData(form).values()].map(Number),language)
    output.replaceChildren()
    add(output,'h2',report.score+'/100 · '+report.band)
    add(output,'p',t('Self-assessment only. Start with starred areas.','თვითშეფასება. დაიწყეთ ვარსკვლავით მონიშნული მიმართულებებით.'))
    for (const area of report.areas) {
      const card = add(output,'article')
      add(card,'strong',(report.priorities.includes(area.id)?'★ ':'')+area.name+' · '+area.points+'/'+area.maximum)
      add(card,'p',area.action)
    }
    output.focus()
  }
}
menu.onchange = render
render()
