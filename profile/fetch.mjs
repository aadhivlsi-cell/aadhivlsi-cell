import fs from 'node:fs';
const {user}=JSON.parse(fs.readFileSync('profile/config.json'));
const token=process.env.GITHUB_TOKEN;
if(!token){console.log('No token. Using local data if available.');process.exit(0)}
const query=`query($login:String!,$after:String){
 user(login:$login){
   followers{totalCount}
   contributionsCollection{
     totalCommitContributions totalPullRequestContributions totalIssueContributions
     contributionCalendar{totalContributions weeks{contributionDays{date contributionCount weekday}}}
   }
   repositories(first:50,after:$after,privacy:PUBLIC,ownerAffiliations:[OWNER],isFork:false){
     totalCount pageInfo{hasNextPage endCursor}
     nodes{name stargazerCount languages(first:30,orderBy:{field:SIZE,direction:DESC}){edges{size node{name}}}}
   }
 }
}`;
let after=null,account,stars=0,languages={};
do{
 const response=await fetch('https://api.github.com/graphql',{method:'POST',headers:{authorization:'Bearer '+token,'content-type':'application/json'},body:JSON.stringify({query,variables:{login:user,after}})});
 if(!response.ok)throw Error('GitHub HTTP '+response.status);
 const json=await response.json();
 if(json.errors)throw Error(json.errors.map(e=>e.message).join(' '));
 account=json.data.user;
 for(const r of account.repositories.nodes){
  stars+=r.stargazerCount;
  if(r.name===user)continue;
  for(const {size,node} of r.languages.edges) languages[node.name]=(languages[node.name]||0)+size;
 }
 const page=account.repositories.pageInfo;
 after=page.hasNextPage?page.endCursor:null;
}while(after);
const c=account.contributionsCollection;
const data={followers:account.followers.totalCount,stats:[c.totalCommitContributions,c.totalPullRequestContributions,c.totalIssueContributions,stars,account.repositories.totalCount],languages,calendar:c.contributionCalendar};
fs.mkdirSync('profile/data',{recursive:true});
fs.writeFileSync('profile/data/github.json',JSON.stringify(data));
console.log('Loaded public activity for '+user);
