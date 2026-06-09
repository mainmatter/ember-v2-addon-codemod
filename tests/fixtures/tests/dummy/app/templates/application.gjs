import pageTitle from 'ember-page-title/helpers/page-title';

import exampleComponentGjs from 'dummy/components/example-component';
import consumerComponent  from 'test-addon/components/consumer-component';

<template>
  {{pageTitle "Dummy"}}

  <h2 id="title">Welcome to Ember</h2>

  <exampleComponentGjs></exampleComponentGjs>

  <br>

  <consumerComponent></consumerComponent>
  {{outlet}}
</template>
