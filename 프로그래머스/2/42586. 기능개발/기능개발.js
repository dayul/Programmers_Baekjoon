function solution(progresses, speeds) {
    var answer = [];
    const days = progresses.map((p, i) => {
        return Math.ceil((100 - p) / speeds[i]);
    });
    let max = days[0], cnt = 1;
    
    for(let i = 1; i < days.length; i++) {
        if(days[i] > max) {
            answer.push(cnt);
            max = days[i];
            cnt = 1;
        }
        else {
            cnt++;
        }
    }
    
    answer.push(cnt);
    
    return answer;
}