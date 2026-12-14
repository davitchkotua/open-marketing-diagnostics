// Each row contains an area ID, bilingual label, action and observable practices.
const questionnaire = {
  version: 'sme-1',
  scale: [['Never','არასდროს'],['Sometimes','ზოგჯერ'],['Consistently','რეგულარულად']],
  bands: [[0,'Start a routine','დანერგეთ პრაქტიკა'],[40,'Improve consistency','იმუშავეთ თანმიმდევრულობაზე'],[80,'Review and refine','გადაამოწმეთ და დახვეწეთ']],
  areas: [
    ['listening',['Customer insight','მომხმარებლის საჭიროებები'],
      ['Record the reasons behind the next five lost sales.','ჩაინიშნეთ, რატომ ვერ შედგა მომდევნო ხუთი გაყიდვა.'],
      ['Do you ask new buyers what prompted their purchase?','ეკითხებით ახალ მყიდველებს, რამ უბიძგა მათ შეძენისკენ?'],
      ['Do you group customer objections by theme?','აჯგუფებთ მომხმარებელთა შენიშვნებს თემების მიხედვით?']],
    ['testing',['Offer testing','შეთავაზების გამოცდა'],
      ['Compare two headlines with the same audience and track inquiries.','ერთსა და იმავე აუდიტორიაზე გამოცადეთ ორი სათაური და დაითვალეთ მომართვები.'],
      ['Do you test a single change at a time?','ერთ ჯერზე მხოლოდ ერთ ცვლილებას ცდით?'],
      ['Do you record unsuccessful experiments?','აღრიცხავთ წარუმატებელ ექსპერიმენტებს?']],
    ['retention',['Repeat business','განმეორებითი გაყიდვები'],
      ['Compare repeat purchases across two monthly buyer groups.','შეადარეთ ორ სხვადასხვა თვეში შეძენილი მომხმარებლების განმეორებითი შესყიდვები.'],
      ['Do you measure time between purchases?','ზომავთ შესყიდვებს შორის გასულ დროს?'],
      ['Do you review why customers leave?','სწავლობთ, რატომ მიდიან მომხმარებლები?']]
  ]
}
if (typeof module !== 'undefined') module.exports = questionnaire
