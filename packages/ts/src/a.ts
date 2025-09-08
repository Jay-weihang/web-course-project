class Person {
  name: string;
  constructor(name: string) {
    this.name = name;
  }
  say(who: string) {
    const firstChar = who.charAt(0).toLocaleUpperCase();
    console.log(`${firstChar}${who.slice(1)} bless you`);
  }
}

const DPZ = new Person("DPZ");
const 主 = 6;
DPZ.say(主); // 编译时报错