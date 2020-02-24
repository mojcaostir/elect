import app from "./app";
import {config} from "./config";

app.set('port', config.app.PORT);

app.listen(app.get('port'), function() {
  console.log('Express server listening on port 3000');
});
